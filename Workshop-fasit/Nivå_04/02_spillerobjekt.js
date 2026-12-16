// Spillerobjekt
//
// Mål: Lagre flere egenskaper i ett objekt og endre dem med en funksjon.
//
// Steg for steg:
// 1. Lag et objekt player med name: Ola, health: 100, xp: 50 og level: 1.
// 2. Skriv ut objektet før endringer.
// 3. Lag en funksjon addXP som tar imot et spillerobjekt og et antall XP.
// 4. Øk xp-egenskapen til objektet med antallet som blir sendt inn.
// 5. Kall funksjonen med player og 25. Skriv ut objektet på nytt.
// 6. Kall funksjonen igjen med player og 50.
//
// Forventet resultat / eksempel:
// XP før: 50
// XP etter første kall: 75
// XP etter andre kall: 125
//
// Hint: Bruk punktnotasjon for å lese og endre egenskaper i et objekt.
//
// Løsningsforslag:


const player = { name: "Ola", health: 100, xp: 50, level: 1 };
console.log(player);
function addXP(player, amount) {
    player.xp += amount;
}
console.log("XP før:" + player.xp);
addXP(player, 25);
console.log(player);
console.log("XP etter første kall:" + player.xp);
addXP(player, 50);
console.log("XP etter andre kall:" + player.xp);
