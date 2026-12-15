function returnArray() {
    let arr = [];
    for (let i = 0; i <= 100; i++) {

        arr.push(i);}
        return arr;
    }

    
    function sumArray(array) {
        let sum = 0;
        for (let i = 0 ; i < array.length; i ++)
            if (array[i] %2 === 0 )
                sum += array[i];
        return sum;
    }

    function callFunction() {
        const arr = returnArray();
        console.log(sumArray(arr));
    }
    
function setupButton() {
    const button = document.getElementById("clickBtn");

    if (button === null) {
        console.error("Button with id 'clickBtn' was not found");
        return;
    }
    button.addEventListener("click", callFunction);
}


setupButton();
