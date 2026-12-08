const button = document.getElementById('myButton');
const output = document.getElementById("introduction");

const sayThanks = function() {
    output.textContent = "Thank you for clicking the button!";
}

button.addEventListener('click', sayThanks);