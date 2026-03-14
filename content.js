// content.js
// PHASE 1 — URL Feature Extraction

console.log("PhishGuard content script loaded");

// MAIN FEATURE EXTRACTION FUNCTION
function extractFeatures() {

    const url = window.location.href;
    const domain = location.hostname;

    const features = [];

    // 1 IP in URL
    features.push(/(\d{1,3}\.){3}\d{1,3}/.test(url) ? -1 : 1);

    // 2 URL Length
    if (url.length < 54) features.push(1);
    else if (url.length <= 75) features.push(0);
    else features.push(-1);

    // 3 @ symbol
    features.push(url.includes("@") ? -1 : 1);

    // 4 dash in domain
    features.push(domain.includes("-") ? -1 : 1);

    // 5 subdomains
    const subdomains = domain.split(".").length - 2;
    if (subdomains <= 1) features.push(1);
    else if (subdomains === 2) features.push(0);
    else features.push(-1);

    // 6 HTTPS
    features.push(location.protocol === "https:" ? 1 : -1);

    // 7 Domain length heuristic
    features.push(domain.length > 15 ? -1 : 1);

    // 8 favicon domain
    const favicon = document.querySelector("link[rel*='icon']");
    if (favicon && !favicon.href.includes(domain)) features.push(-1);
    else features.push(1);

    // 9 port
    features.push(location.port ? -1 : 1);

    // 10 https token
    features.push(domain.includes("https") ? -1 : 1);

    // 11 external object ratio
    const imgs = document.images;
    let external = 0;

    for (let img of imgs) {
        if (!img.src.includes(domain)) external++;
    }

    const ratio = imgs.length ? external / imgs.length : 0;
    features.push(ratio > 0.6 ? -1 : ratio > 0.3 ? 0 : 1);

    // 12 anchor URLs
    const anchors = document.links;
    let suspicious = 0;

    for (let a of anchors) {
        if (!a.href.includes(domain)) suspicious++;
    }

    const aratio = anchors.length ? suspicious / anchors.length : 0;
    features.push(aratio > 0.6 ? -1 : aratio > 0.3 ? 0 : 1);

    // 13 meta/script/link tags
    const links = document.querySelectorAll("link, script, meta");
    features.push(links.length > 20 ? -1 : 1);

    // 14 SFH
    const forms = document.forms;
    let sfh = 1;
    for (let f of forms) {
        if (!f.action || f.action.includes("about:blank")) sfh = -1;
    }
    features.push(sfh);

    // 15 submit to email
    let emailSubmit = 1;
    for (let f of forms) {
        if (f.action.startsWith("mailto:")) emailSubmit = -1;
    }
    features.push(emailSubmit);

    // 16 abnormal URL
    features.push(!url.includes(domain) ? -1 : 1);

    // 17 redirects
    let redirects = performance.getEntriesByType("navigation")[0]?.redirectCount || 0;
    features.push(redirects > 1 ? -1 : 1);

    // 18 mouseover
    features.push(document.querySelector("[onmouseover]") ? -1 : 1);

    // 19 popup
    features.push(window.open ? -1 : 1);

    // 20 iframe
    features.push(document.querySelector("iframe") ? -1 : 1);

    // 21 domain age estimation
    features.push(domain.length > 20 ? -1 : 1);

    // 22 suspicious keywords
    features.push(/login|verify|secure|update|confirm/i.test(url) ? -1 : 1);

    // 23 URL shorteners
    features.push(/bit\.ly|tinyurl|goo\.gl|t\.co/.test(url) ? -1 : 1);

    // 24 double slash redirect
    features.push(url.lastIndexOf("//") > 7 ? -1 : 1);

    // 25 URL length > 75
    features.push(url.length > 75 ? -1 : 1);

    // 26 dots count
    features.push((url.match(/\./g) || []).length > 3 ? -1 : 1);

    // 27 hex encoding
    features.push(/%[0-9A-F]{2}/i.test(url) ? -1 : 1);

    // 28 multiple subdomains
    features.push(subdomains > 2 ? -1 : 1);

    // 29 brand misspelling
    features.push(/paypa1|g00gle|faceb00k/i.test(domain) ? -1 : 1);

    // 30 excessive special characters
    features.push(/[@!#$%^&*]/.test(url) ? -1 : 1);

    return features;
}


// SEND FEATURES TO BACKGROUND
function analyzePage() {

    const features = extractFeatures();

    console.log("PhishGuard Features:", features);

    chrome.runtime.sendMessage({
        type: "PHISH_FEATURES",
        features: features
    }, (response) => {

        console.log("PhishGuard Prediction:", response);

    });
}


// AUTO RUN WHEN PAGE LOADS
window.addEventListener("load", () => {

    console.log("PhishGuard analyzing page...");

    analyzePage();

});


// ALSO SUPPORT MESSAGE FROM BACKGROUND
chrome.runtime.onMessage.addListener((msg) => {

    if (msg.action === "EXTRACT_FEATURES") {

        analyzePage();

    }

});