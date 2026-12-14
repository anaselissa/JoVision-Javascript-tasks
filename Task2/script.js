function printHello() {
    console.log("Hello World");
}

function setupButton() {
    const button = document.getElementById("clickBtn");

    if (button === null) {
        console.error("Button with id 'clickBtn' was not found");
        return;
    }
    button.addEventListener("click", printHello);
}


setupButton();
