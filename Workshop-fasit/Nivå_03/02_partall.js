// Partall
//
// Mål: Kombiner en løkke med en betingelse.
//
// Steg for steg:
// 1. Lag en løkke som går fra 1 til 100.
// 2. Sjekk inne i løkken om tallet er delelig på 2 uten rest.
// 3. Skriv bare ut tallet dersom betingelsen stemmer.
// 4. Kontroller at 2 og 100 vises, men ikke 1 eller 99.
//
// Forventet resultat / eksempel:
// 2
// 4
// 6
// ...
// 100
//
// Hint: Modulo (%) gir resten etter en divisjon.
//
// Løsningsforslag:


for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
