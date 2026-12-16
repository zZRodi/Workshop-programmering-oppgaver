// Leaderboard
//
// Mål: Jobb med en array av objekter og sorter data.
//
// Steg for steg:
// 1. Lag en array players med fem objekter. Hvert objekt skal ha name og score.
// 2. Bruk Ola: 120, Sam: 300, Kim: 90, Robin: 200 og Charlie: 150.
// 3. Finn spilleren med høyest score og skriv ut navn og poeng.
// 4. Sorter spillerne fra høyest til lavest score.
// 5. Bruk en løkke til å skrive ut plassering, navn og poeng.
// 6. Test ved å endre Kim sin score til 400 og kjøre på nytt.
//
// Forventet resultat / eksempel:
// Beste spiller: Sam (300)
// 1. Sam: 300
// 2. Robin: 200
// 3. Charlie: 150
// 4. Ola: 120
// 5. Kim: 90
//
// Hint: Du kan bruke en løkke for å finne maksimum og sort() med en sammenligningsfunksjon.
//
// Løsningsforslag:


const players = [
    { name: "Ola", score: 120 },
    { name: "Sam", score: 300 },
    { name: "Kim", score: 90 },
    { name: "Robin", score: 200 },
    { name: "Charlie", score: 150 }
];
let best = players[0];
for (const player of players) {
    if (player.score > best.score) best = player;
}
console.log(`Beste spiller: ${best.name} (${best.score})`);
players.sort((a, b) => b.score - a.score);
for (let i = 0; i < players.length; i++) {
    console.log(`${i + 1}. ${players[i].name}: ${players[i].score}`);
}
