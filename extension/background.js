
// VeriFyre background service worker.

// Listen for messages from content.js and popup.js.
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  // Close the current tab when requested.
  if (request.action === "CLOSE_TAB" && sender.tab?.id !== undefined) {
    chrome.tabs.remove(sender.tab.id);
    return;
  }

  // Handle website URL scanning through the deployed backend.
  if (request.action === "URL_CHECK_REQUEST") {

    (async () => {
      try {

        // Validate the submitted URL.
        if (typeof request.url !== "string" || !request.url.trim()) {
          throw new Error("No website URL was provided.");
        }

        // Send URL to the live Render backend.
        const response = await fetch(
          "https://verifyre-backend.onrender.com/check-url",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              url: request.url
            })
          }
        );

        // Read backend JSON response.
        let data;

        try {
          data = await response.json();
        } catch {
          throw new Error(
            `Backend returned an unreadable response (HTTP ${response.status}).`
          );
        }

        // Handle unsuccessful HTTP responses.
        if (!response.ok) {
          throw new Error(
            data.detail || `URL check failed (HTTP ${response.status}).`
          );
        }

        // Only verified threat-intelligence matches
        // can trigger a confirmed fraud alert.
        const confirmed =
          data.threat_confirmed === true &&
          data.is_fraud === true &&
          data.verdict === "known_threat";

        // Preserve ML predictions as advisory signals.
        const safeData = {
          ...data,

          // Confirmed fraud requires verified threat intelligence.
          is_fraud: confirmed,
          threat_confirmed: confirmed,

          // Preserve the original ML prediction.
          model_flagged: Boolean(data.model_flagged),

          // Keep the verdict consistent with confirmation.
          verdict: confirmed
            ? "known_threat"
            : (
                data.verdict === "verification_unavailable"
                  ? "verification_unavailable"
                  : "no_known_threat"
              ),

          // Preserve the backend's original risk scores.
          risk_score: data.risk_score ?? 0,
          ml_risk_score: data.ml_risk_score ?? 0
        };

        // Return successful result to content.js.
        sendResponse({
          ok: true,
          data: safeData
        });

      } catch (error) {

        // Return backend or network errors.
        sendResponse({
          ok: false,
          error: error.message || "Could not connect to VeriFyre backend."
        });

      }
    })();

    // Keep the message channel open for asynchronous fetch.
    return true;
  }

  // Save the latest URL scan result.
  if (request.action === "URL_CHECK_RESULT" && request.result) {

    const resultToSave = {
      ...request.result,
      tabId: sender.tab?.id ?? null
    };

    chrome.storage.local.set({
      latestUrlCheck: resultToSave
    });
  }

});
