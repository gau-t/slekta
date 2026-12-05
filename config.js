// Firebase-oppsett for Øvrebø Slekta.
// Lim inn verdiene fra Firebase-konsollen (Prosjektinnstillinger -> Dine apper -> SDK-oppsett -> Konfigurasjon).
// Disse verdiene er ikke hemmelige. Tilgangen styres av reglene i firestore.rules.
// Så lenge apiKey starter med "LIM", kjører appen i demomodus og lagrer bare i nettleseren.
window.SLEKTA_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDs1yQ70a2lBnvrGHELDglM6L7EuQ-CuDg",
    authDomain: "ovrebo-slekt.firebaseapp.com",
    projectId: "ovrebo-slekt",
    storageBucket: "ovrebo-slekt.firebasestorage.app",
    messagingSenderId: "422146896872",
    appId: "1:422146896872:web:81f95c76b9214c70d9ea5d"
  }
};
