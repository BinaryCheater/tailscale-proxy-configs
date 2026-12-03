function main(config) {
  var proxyName = "Tailscale";
  var groupName = "Tailscale访问";
  var preferredUpstream = ""; // Optional: a proxy or group to use instead of MATCH.
  var magicDnsSuffix = ""; // Optional: your tailnet's MagicDNS suffix.

  config.proxies = config.proxies || [];
  config["proxy-groups"] = config["proxy-groups"] || [];
  config.rules = config.rules || [];

  // Avoid duplicate managed entries when the override is applied again.
  config.proxies = config.proxies.filter(function (item) {
    return item.name !== proxyName;
  });
  config["proxy-groups"] = config["proxy-groups"].filter(function (item) {
    return item.name !== groupName;
  });

  var tailscale = {
    name: proxyName,
    type: "tailscale",
    hostname: "clashmi-android",
    "state-dir": "tailscale",
    udp: true,
    "accept-routes": true,
  };
  var matchRule = config.rules.find(function (rule) {
    return typeof rule === "string" && /^MATCH\s*,/i.test(rule.trim());
  });
  var upstream = preferredUpstream.trim() || (matchRule && matchRule.split(",")[1].trim());
  var outbounds = new Map(
    config.proxies.concat(config["proxy-groups"]).map(function (item) {
      return [item.name, item];
    })
  );

  function dependsOnTailscale(name, path) {
    if (name === proxyName || name === groupName || name === "GLOBAL" || path.has(name)) {
      return true;
    }
    var outbound = outbounds.get(name);
    if (!outbound) return false;
    if (outbound.type === "tailscale" || outbound["include-all"] || outbound["include-all-proxies"]) {
      return true;
    }
    var nextPath = new Set(path);
    nextPath.add(name);
    return (outbound.proxies || []).some(function (member) {
      return dependsOnTailscale(member, nextPath);
    }) || (outbound["dialer-proxy"] && dependsOnTailscale(outbound["dialer-proxy"], nextPath));
  }

  var upstreamConfig = outbounds.get(upstream);
  if (upstreamConfig && upstreamConfig.type !== "direct" && !dependsOnTailscale(upstream, new Set())) {
    tailscale["dialer-proxy"] = upstream;
  }
  config.proxies.push(tailscale);

  config["proxy-groups"].push({
    name: groupName,
    type: "select",
    proxies: [proxyName, "DIRECT"],
  });

  var tailscaleRules = [
    "IP-CIDR,100.64.0.0/10," + groupName + ",no-resolve",
    "IP-CIDR6,fd7a:115c:a1e0::/48," + groupName + ",no-resolve",
  ];
  if (magicDnsSuffix) {
    tailscaleRules.unshift("DOMAIN-SUFFIX," + magicDnsSuffix + "," + groupName);
  }

  config.rules = config.rules.filter(function (rule) {
    if (typeof rule !== "string") return true;
    var fields = rule.split(",");
    if (fields[2] !== groupName) return true;
    var managed = (fields[0] === "IP-CIDR" && fields[1] === "100.64.0.0/10") ||
      (fields[0] === "IP-CIDR6" && fields[1] === "fd7a:115c:a1e0::/48") ||
      (fields[0] === "DOMAIN-SUFFIX" && fields[1].endsWith(".ts.net"));
    return !managed;
  });

  // Tailnet rules must be placed before the subscription's MATCH rule.
  config.rules = tailscaleRules.concat(config.rules);
  return config;
}
