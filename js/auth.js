
import { app } from './firebase.js';

import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
updateProfile,
signOut
}
from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

const auth = getAuth(app);

const registerBtn=document.getElementById('register-btn');

if(registerBtn){

registerBtn.addEventListener('click',async()=>{

const name=document.getElementById('name').value;
const email=document.getElementById('email').value;
const password=document.getElementById('password').value;

const user=await createUserWithEmailAndPassword(auth,email,password);

await updateProfile(user.user,{
displayName:name
});

alert('Cuenta creada');

window.location.href='login.html';

});

}

const loginBtn=document.getElementById('login-btn');

if(loginBtn){

loginBtn.addEventListener('click',async()=>{

const email=document.getElementById('email').value;
const password=document.getElementById('password').value;

await signInWithEmailAndPassword(auth,email,password);

window.location.href='profile.html';

});

}
