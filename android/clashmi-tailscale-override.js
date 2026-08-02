function main(config) {
  var proxyName = "Tailscale";
  var groupName = "Tailscale访问";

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

  config.proxies.push({
    name: proxyName,
    type: "tailscale",
    hostname: "clashmi-android",
    "state-dir": "tailscale",
    udp: true,
    "accept-routes": true,
  });

  config["proxy-groups"].push({
    name: groupName,
    type: "select",
    proxies: [proxyName, "DIRECT"],
  });

  var tailscaleRules = [
    "DOMAIN-SUFFIX,tailbec438.ts.net," + groupName,
    "IP-CIDR,100.64.0.0/10," + groupName + ",no-resolve",
    "IP-CIDR6,fd7a:115c:a1e0::/48," + groupName + ",no-resolve",
  ];

  config.rules = config.rules.filter(function (rule) {
    return (
      rule.indexOf("tailbec438.ts.net," + groupName) === -1 &&
      rule.indexOf("100.64.0.0/10," + groupName) === -1 &&
      rule.indexOf("fd7a:115c:a1e0::/48," + groupName) === -1
    );
  });

  // Tailnet rules must be placed before the subscription's MATCH rule.
  config.rules = tailscaleRules.concat(config.rules);
  return config;
}
