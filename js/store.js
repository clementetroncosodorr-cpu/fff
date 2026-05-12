
window.cart = JSON.parse(localStorage.getItem('revn_cart')) || [];

window.toggleCart=function(){

document.getElementById('cart').classList.toggle('active');

}

window.addToCart=function(name,price,img){

cart.push({name,price,img});

localStorage.setItem('revn_cart',JSON.stringify(cart));

renderCart();

}

window.removeItem=function(index){

cart.splice(index,1);

localStorage.setItem('revn_cart',JSON.stringify(cart));

renderCart();

}

function renderCart(){

const items=document.getElementById('cart-items');

if(!items) return;

items.innerHTML='';

let total=0;

cart.forEach((item,index)=>{

total += item.price;

items.innerHTML += `
<div class="cart-item">

<img src="${item.img}">

<div>
<h3>${item.name}</h3>
<p>$${item.price.toLocaleString()}</p>

<button onclick="removeItem(${index})">
Eliminar
</button>

</div>

</div>
`;

});

document.getElementById('total').innerText=
total.toLocaleString();

document.getElementById('cart-count').innerText=
cart.length;

}

renderCart();
