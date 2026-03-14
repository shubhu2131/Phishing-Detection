// background.js
// Service Worker (ES Module)

import { PhishGuardClassifier } from "./models/classifier.js";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {

    if (message.type === "PHISH_FEATURES") {

        console.log("Features received:", message.features);

        const result = PhishGuardClassifier.predict(message.features);

        console.log("Prediction result:", result);

        chrome.storage.local.set({
            phishingResult: result,
            url: sender.tab.url
        });

        sendResponse(result);
    }

    return true;
});