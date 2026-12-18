
function handleResponse(response) {
    if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
    }

    return response.json();
}

function showResult(data) {
    const { name, age } = data;

    const estimatedAge = age === null ? "Unknown" : age;

    alert(
        "Your name is: " + name +
        "\nYour age is: " + estimatedAge
    );
}

function handleError(error) {
    alert("Request failed: " + error.message);
}

function getAge(name) {
    const url = "https://api.agify.io?name=" + encodeURIComponent(name);

    fetch(url)
        .then(handleResponse)
        .then(showResult)
        .catch(handleError);
}

function handleSubmit() {
    const nameInput = document.getElementById("name");

    if (nameInput === null) {
        console.log("Name input not found");
        return;
    }

    const name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    getAge(name);
}

function setButton() {
    const button = document.getElementById("submit");

    if (button === null) {
        console.log("Submit button not found");
        return;
    }

    button.addEventListener("click", handleSubmit);
}

setButton();
