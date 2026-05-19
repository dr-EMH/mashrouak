const firebaseConfig = {
    apiKey: "AIzaSyBQ8F_ew15r5hnKXLm8qV0KLHICfxbrer4",
    authDomain: "mashrouak-123.firebaseapp.com",
    projectId: "mashrouak-123",
    storageBucket: "mashrouak-123.firebasestorage.app",
    messagingSenderId: "462572478839",
    appId: "1:462572478839:web:620c39bedc730f8420c172",
    measurementId: "G-VC3FBFBDMT"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();