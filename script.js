let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
    let userNum = Number(document.getElementById("guess").value);
    let message = document.getElementById("message");

    if (!userNum) {
        message.innerText = "Number de bhai 😑";
        return;
    }

    attempts++;

    if (userNum === secretNumber) {
        message.innerText =
        `Well Done Sala 😎  
${attempts} ta attempts lagche.  
Ami to vabchilam tor brain nai, but ache mone hoy 😂`;
    }
    else if (userNum > secretNumber) {
        message.innerText = "Beshi ponditi koros🙄? Eto boro number ke chinta korte bolche tore?🙄";
    }
    else {
        message.innerText = "Tor moto ami eto bolod je eto choto number cinta korbo?? 😒";
    }
}
