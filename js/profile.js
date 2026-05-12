
import { app } from './firebase.js';

import {
getAuth,
onAuthStateChanged,
signOut
}
from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

const auth=getAuth(app);

onAuthStateChanged(auth,(user)=>{

if(user){

document.getElementById('user-name').innerText=
'Nombre: '+user.displayName;

document.getElementById('user-email').innerText=
'Correo: '+user.email;

const cart=
JSON.parse(localStorage.getItem('revn_cart')) || [];

document.getElementById('saved-cart').innerHTML=
cart.map(item=>`
<div style="background:#111;padding:20px;border:1px solid #222">
${item.name} - $${item.price}
</div>
`).join('');

}else{

window.location.href='login.html';

}

});

document.getElementById('logout-btn').addEventListener('click',async()=>{

await signOut(auth);

window.location.href='login.html';

});
