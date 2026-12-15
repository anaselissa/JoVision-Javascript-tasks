function returnArray() {
    let arr = [];
    for (let i = 0; i <= 100; i++) {
        arr.push(i);
    }
    return arr;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}

function notDivBy3(num) {
    return num % 3 !== 0;
}

function addThree(num) {
    return num + 3;
}

function descending(a, b) {
    return b - a;
}

function buttonA() {
    let arr = returnArray();
    console.log(arr.filter(notDivBy3));
}

function buttonB() {
    let arr = returnArray();
    for (let i = 100; i <= 150; i++) {
        arr.push(i);
    }
    console.log(arr);
}

function buttonC() {
    let arr = returnArray();
    console.log(arr.map(addThree));
}

function buttonD() {
    let arr = returnArray();
    console.log(arr.slice(20, 41));
}

function buttonE() {
    let arr = returnArray();
    shuffle(arr);
    console.log(arr.slice());
    arr.sort(descending);
    console.log(arr);
}

function setupButton(id, func) {
    const button = document.getElementById(id);

    if (button === null) {
        console.error("Button with id '" + id + "' was not found");
        return;
    }
    button.addEventListener("click", func);
}

setupButton("btnA", buttonA);
setupButton("btnB", buttonB);
setupButton("btnC", buttonC);
setupButton("btnD", buttonD);
setupButton("btnE", buttonE);
