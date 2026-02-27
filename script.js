let cart = [];

function addToCart(name, price) {
  cart.push({name, price});
  displayCart();
}

function displayCart() {
  let list = document.getElementById("cartItems");
  let total = 0;
  list.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item.name + " - " + item.price + " FC";
    list.appendChild(li);
    total += item.price;
  });

  document.getElementById("total").textContent = total;
}

function order() {
  if (cart.length === 0) {
    alert("Votre panier est vide");
    return;
  }

  let message = "Bonjour, je veux commander :%0A";
  let total = 0;

  cart.forEach(item => {
    message += "- " + item.name + " : " + item.price + " FC%0A";
    total += item.price;
  });
function loadImage(event, id){
  const file = event.target.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = function(e){
      document.getElementById(id).src = e.target.result;
    }
    reader.readAsDataURL(file);
  }
}

  message += "%0ATotal : " + total + " FC";

  window.open("https://wa.me/2693450655?text=" + message, "_blank");