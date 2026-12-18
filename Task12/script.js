
function createUser(name, age) {
    return {
        name: name,
        age: age,
        timestamp: new Date()
    };
}

function showUser(user) {
    const { name, age, timestamp } = user;

    alert(
        "Your name is: " + name +
        "\nYour age is: " + age +
        "\nTimestamp: " + timestamp
    );
}

function handleSubmit() {
    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");

    if (nameInput === null || ageInput === null) {
        console.log("Input fields not found");
        return;
    }

    const name = nameInput.value.trim();
    const age = ageInput.value.trim();

    if (name === "" || age === "") {
        alert("Please enter your name and age.");
        return;
    }

    const ageNumber = Number(age);

    if (!Number.isFinite(ageNumber) || ageNumber <= 0) {
        alert("Please enter a valid positive age.");
        return;
    }

    const user = createUser(name, ageNumber);

    showUser(user);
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
