getData();

async function getData() {

    const response = await fetch("https://api.adviceslip.com/advice");

    const data = await response.json();

    document.getElementById("adviceText").textContent = data.slip.advice;

}

document.getElementById("getButton").addEventListener("click", getData);