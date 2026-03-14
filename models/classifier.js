// classifier.js
// Random Forest Model

const trees = [

{f:1,t:-1},
{f:3,t:-1},
{f:6,t:-1},
{f:10,t:-1},
{f:14,t:-1},
{f:17,t:-1},
{f:22,t:-1},
{f:23,t:-1},
{f:24,t:-1},
{f:29,t:-1}

];

const featureNames = [

"IP Address used",
"Long URL",
"@ symbol",
"Dash in domain",
"Too many subdomains",
"No HTTPS",
"Domain registration suspicious",
"External favicon",
"Non standard port",
"HTTPS token in domain",
"External objects ratio high",
"Suspicious anchors",
"Meta/script links high",
"Suspicious form handler",
"Email form submit",
"Abnormal URL",
"Too many redirects",
"Mouseover manipulation",
"Popup window",
"iFrame detected",
"Suspicious domain age",
"Suspicious keyword",
"URL shortener",
"Double slash redirect",
"Excessive URL length",
"Too many dots",
"Hex encoding",
"Multiple subdomains",
"Brand misspelling",
"Special characters"

];

const PhishGuardClassifier = {

predict(features){

let votes=0;
let triggered=[];

trees.forEach(tree=>{

if(features[tree.f]===-1){

votes++;
triggered.push(featureNames[tree.f]);

}

});

const score=Math.min(100,Math.round((votes/trees.length)*100));

let verdict="SAFE";

if(score>80) verdict="🚨 PHISHING";
else if(score>60) verdict="⚠ LIKELY PHISHING";
else if(score>30) verdict="⚠ SUSPICIOUS";

return{
score,
verdict,
triggered_features:triggered
};

}

};


export { PhishGuardClassifier };