let total = 0;

function login() {
    let username = document.getElementById("username");

    if (!username || username.value.trim() === "") {
        alert("Please enter your Minecraft username");
        return;
    }

    localStorage.setItem("mcUser", username.value);
    window.location.href = "store.html";
}

document.addEventListener("DOMContentLoaded", () => {
    let playerElement = document.getElementById("player");
    let user = localStorage.getItem("mcUser");

    if (playerElement && user) {
        playerElement.innerText = user;
    }
});

function buy(item, price) {
    let cart = document.getElementById("cart");
    let totalElement = document.getElementById("total");

    let li = document.createElement("li");
    li.innerText = item + " - " + price + "$";
    cart.appendChild(li);

    total += price;
    totalElement.innerText = total;
}

function pay() {
    if (total === 0) {
        alert("Your cart is empty!");
        return;
    }

    let user = localStorage.getItem("mcUser") || "Player";

    alert(
        "Thank you " + user + "!\n\n" +
        "Your purchase of " + total + "$ was successful.\n\n" +
        "Connect to the server:\nplay.ultimis.net"
    );

    document.getElementById("cart").innerHTML = "";
    total = 0;
    document.getElementById("total").innerText = total;
}
