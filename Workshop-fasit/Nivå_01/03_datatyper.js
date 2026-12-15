// Datatyper
//
// Mål: Skille mellom tekst, tall og sannhetsverdier.
//
// Steg for steg:
// 1. Lag en variabel gameName med en valgfri spilltittel.
// 2. Lag en variabel score med tallet 100.
// 3. Lag en variabel isOnline med verdien true.
// 4. Skriv ut datatypen til hver variabel med typeof og console.log().
// 5. Bytt score fra tallet 100 til teksten "100" og se hva som skjer.
//
// Hint: typeof forteller hvilken datatype en verdi har.
//
// Løsningsforslag:


const gameName = "Minecraft";
let score = 100;
const isOnline = true;
console.log(typeof gameName);
console.log(typeof score);
console.log(typeof isOnline);
score = "100";
console.log(typeof score);
