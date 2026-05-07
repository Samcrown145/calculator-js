 const screen = document.getElementById('screen');

function appendToScreen(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = "";
}

function calculate() {
    if (screen.value === "") {
        screen.value = "0";
    } 
    
    else {
        
        let result = eval(screen.value);

        if (result === undefined || isNaN(result)) {
            screen.value = "Error";
        } else {
            screen.value = result;
        }
    }
}

