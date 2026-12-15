// Karaktersystem
//
// Mål: Bruk flere betingelser til å gi en karakter.
//
// Steg for steg:
// 1. Lag en variabel points med en valgfri poengsum mellom 0 og 100.
// 2. Bruk if, else if og else til å finne riktig karakter.
// 3. Bruk grensene: 0–19 = 1, 20–39 = 2, 40–59 = 3, 60–79 = 4, 80–89 = 5, 90–100 = 6.
// 4. Skriv ut karakteren. Du kan anta at poeng er et heltall mellom 0 og 100.
// 5. Test med 0, 19, 20, 75, 89, 90 og 100.
//
// Hint: Det kan være enklere å sjekke den høyeste karaktergrensen først.
//
// Løsningsforslag:


const points = 75;
let grade = 0;
if (points >= 90) {
    grade = 6;
} else if (points >= 80) {
    grade = 5;
} else if (points >= 60) {
    grade = 4;
} else if (points >= 40) {
    grade = 3;
} else if (points >= 20) {
    grade = 2;
} else {
    grade = 1;
}
console.log("Karakter:", grade);
