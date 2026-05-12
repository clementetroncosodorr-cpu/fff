
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';

export const firebaseConfig = {
apiKey: "PON_TU_API_KEY",
authDomain: "PON_TU_AUTH_DOMAIN",
projectId: "PON_TU_PROJECT_ID",
storageBucket: "PON_TU_STORAGE",
messagingSenderId: "PON_TU_SENDER_ID",
appId: "PON_TU_APP_ID"
};

export const app = initializeApp(firebaseConfig);
