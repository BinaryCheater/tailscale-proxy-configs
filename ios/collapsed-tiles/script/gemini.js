const serviceUrl = "https://gemini.google.com/app";

function finish(content, backgroundColor) {
  $done({ content: content, backgroundColor: backgroundColor });
}

function getStatus(response) {
  const value = response && (response.status || response.statusCode);
  const match = String(value || "").match(/\d{3}/);
  return match ? Number(match[0]) : 0;
}

$httpClient.get(
  {
    url: serviceUrl,
    headers: {
      "User-Agent":
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148",
    },
    timeout: 8,
    "auto-redirect": true,
  },
  (error, response) => {
    if (error) {
      finish("Network Error", "");
      return;
    }

    const status = getStatus(response);
    if (status === 451) {
      finish("Region Blocked", "#C45D4C");
    } else if (status === 401 || status === 403) {
      finish(`Reachable (${status})`, "#D6A85F");
    } else if (status >= 500) {
      finish(`Service Error (${status})`, "#C45D4C");
    } else if (status >= 400) {
      finish(`HTTP ${status}`, "");
    } else {
      finish(status ? `Available (${status})` : "Reachable", "#88A788");
    }
  }
);
