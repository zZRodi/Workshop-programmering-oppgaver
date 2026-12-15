// Gaming rank
//
// Mål: Bruk betingelser til å bestemme rank.
//
// Steg for steg:
// 1. Lag en variabel xp med verdien 350.
// 2. Lag betingelser for Bronze (0–99), Silver (100–299), Gold (300–499) og Diamond (500 eller mer).
// 3. Lagre riktig rank i en variabel eller skriv den ut direkte.
// 4. Test med 0, 99, 100, 299, 300, 499 og 500. XP skal være et ikke-negativt heltall.
//
// Hint: Bruk if, else if og else.
//
// Løsningsforslag:


const xp = 350;
let rank;
if (xp >= 500) {
    rank = "Diamond";
} else if (xp >= 300) {
    rank = "Gold";
} else if (xp >= 100) {
    rank = "Silver";
} else {
    rank = "Bronze";
}
console.log("XP: " + xp + " rank: " + rank);
