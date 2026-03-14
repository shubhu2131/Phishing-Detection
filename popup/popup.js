document.addEventListener("DOMContentLoaded", () => {

    console.log("Extension popup loaded");

    chrome.storage.local.get(["phishingResult","url"], (data)=>{

        if(!data.phishingResult){
            document.getElementById("verdict").innerText="Analyzing...";
            return;
        }

        const result = data.phishingResult;

        document.getElementById("score").innerText = result.score;
        document.getElementById("verdict").innerText = result.verdict;

        // COLOR LOGIC
        const verdictElement = document.getElementById("verdict");

        if(result.verdict === "Phishing"){
            verdictElement.style.color = "red";
        }
        else{
            verdictElement.style.color = "green";
        }

        const list = document.getElementById("features");
        list.innerHTML = "";

        result.triggered_features.forEach(feature => {
            const li = document.createElement("li");
            li.textContent = feature;
            list.appendChild(li);
        });

        if(data.url){
            document.getElementById("site").innerText = "Site: " + data.url;
        }

    });

});