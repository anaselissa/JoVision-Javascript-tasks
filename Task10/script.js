
function handleResponse(response) {
    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.text();
}

function printIP(data) {
    const button = document.getElementById("get-ip");
    button.textContent = data;
}

function handleError(error) {
    console.log("Request failed:", error);
}

function getIP() {
    fetch("https://api.ipify.org/")
        .then(handleResponse)
        .then(printIP)
        .catch(handleError);
}

function setButton() {
    const button = document.getElementById("get-ip");

    if (button === null) {
        console.log("Button not found");
        return;
    }

    button.addEventListener("click", getIP);
}

setButton();
