
// VeriFyre URL Protection
// ML predictions are advisory. A strong browser warning is shown only when
// the exact URL is listed by URLhaus. A URLhaus no-match is NOT proof of safety.

(async function () {
  const currentUrl = window.location.href;

  if (
    currentUrl.startsWith("chrome://") ||
    currentUrl.startsWith("chrome-extension://") ||
    currentUrl.startsWith("edge://") ||
    currentUrl.startsWith("about:")
  ) {
    return;
  }

  function publishResult(result) {
    chrome.runtime.sendMessage({
      action: "URL_CHECK_RESULT",
      result
    });
  }

  try {
    // The service worker performs the backend request.
    const response = await chrome.runtime.sendMessage({
      action: "URL_CHECK_REQUEST",
      url: currentUrl
    });

    if (!response || response.ok !== true) {
      throw new Error(
        response?.error || "Could not connect to VeriFyre backend."
      );
    }

    const data = response.data;

    const threatIntelMatch =
      data.threat_confirmed === true ||
      data.urlhaus?.match === true;

    const modelFlagged = Boolean(data.model_flagged);

    let verdict = "no_known_threat";
    let statusMessage =
      "No known threat was identified by the available checks. This is not a guarantee that the website is safe.";

    if (threatIntelMatch) {
      const saved = await chrome.storage.local.get("preferredLanguage");
      const language = saved.preferredLanguage || "en";

      const alertText = {
        en: "THREAT INTELLIGENCE ALERT!\n\nThis exact URL matches a URLhaus listing. Avoid entering credentials or payment details.\n\nOK: close this tab | Cancel: stay here.",
        hinglish: "THREAT INTELLIGENCE ALERT!\n\nYe exact URL URLhaus threat list mein mila hai. Apni login ya payment details enter na karein.\n\nOK: tab band karein | Cancel: yahin rahein.",
        hi: "खतरे की चेतावनी!\n\nयह URL URLhaus की खतरा सूची में मिला है। लॉगिन या भुगतान विवरण न डालें।\n\nOK: टैब बंद करें | Cancel: यहीं रहें।",
        pa: "ਖ਼ਤਰੇ ਦੀ ਚੇਤਾਵਨੀ!\n\nਇਹ URL URLhaus ਦੀ ਖ਼ਤਰਾ ਸੂਚੀ ਵਿੱਚ ਮਿਲਿਆ ਹੈ। ਲਾਗਇਨ ਜਾਂ ਭੁਗਤਾਨ ਜਾਣਕਾਰੀ ਨਾ ਦਿਓ।\n\nOK: ਟੈਬ ਬੰਦ ਕਰੋ | Cancel: ਇੱਥੇ ਰਹੋ।",
        bn: "হুমকির সতর্কতা!\n\nএই URL URLhaus হুমকি তালিকায় রয়েছে। লগইন বা পেমেন্টের তথ্য দেবেন না।\n\nOK: ট্যাব বন্ধ করুন | Cancel: এখানেই থাকুন।",
        ta: "அச்சுறுத்தல் எச்சரிக்கை!\n\nஇந்த URL URLhaus அச்சுறுத்தல் பட்டியலில் உள்ளது. உள்நுழைவு அல்லது கட்டண விவரங்களை வழங்க வேண்டாம்.\n\nOK: தாவலை மூடவும் | Cancel: இங்கேயே இருக்கவும்.",
        te: "ముప్పు హెచ్చరిక!\n\nఈ URL URLhaus ముప్పు జాబితాలో ఉంది. లాగిన్ లేదా చెల్లింపు వివరాలు ఇవ్వవద్దు.\n\nOK: ట్యాబ్ మూసివేయండి | Cancel: ఇక్కడే ఉండండి.",
        mr: "धोक्याचा इशारा!\n\nहा URL URLhaus च्या धोका यादीत आहे. लॉगिन किंवा पेमेंट तपशील देऊ नका.\n\nOK: टॅब बंद करा | Cancel: येथेच रहा."
      };

      const userChoosesClose = confirm(
        "⚠️ " + (alertText[language] || alertText.en)
      );

      if (userChoosesClose) {
        chrome.runtime.sendMessage({
          action: "CLOSE_TAB"
        });
      }
    }

    // IMPORTANT: Send successful scan result to the extension.
    publishResult({
      ...data,
      status: "success",
      url: currentUrl,
      checked_at: new Date().toISOString()
    });

  } catch (error) {
    console.error("VeriFyre URL scan error:", error);

    publishResult({
      status: "error",
      url: currentUrl,
      message: error.message || "Could not connect to VeriFyre backend.",
      checked_at: new Date().toISOString()
    });
  }
})();
