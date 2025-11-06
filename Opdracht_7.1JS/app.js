let budget = Math.floor(Math.random() * 100) + 1; // Budget tussen 1 en 100 om het een beetje leuk te maken :)
let product = 60;


if (budget >= product)
{
    let saldo = document.getElementById("saldo");

    saldo.innerHTML = "U heeft genoeg geld!"
    saldo.style.color = "green";
}
else
{
    let saldo = document.getElementById("saldo");

    saldo.innerHTML = "Helaas, te weinig geld!"
    saldo.style.color = "red";
}