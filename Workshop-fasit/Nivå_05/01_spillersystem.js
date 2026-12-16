// Spillersystem
//
// Mål: Kombiner funksjoner, arrays, objekter, JSON, filer og moduler.
//
// Steg for steg:
// 1. Lag en tom array players. Hver spiller skal ha id, name og xp.
// 2. Lag createPlayer(name) som gir spilleren en unik ID, starter XP på 0 og legger spilleren i listen.
// 3. Lag addXP(id, amount) som finner spilleren med riktig ID og øker XP.
// 4. Lag deletePlayer(id) som fjerner riktig spiller.
// 5. Lag showLeaderboard() som viser spillerne sortert etter XP, høyest først.
// 6. Test de fire funksjonene før du går videre.
// 7. Lag asynkrone funksjoner savePlayers() og loadPlayers() som skriver og leser spillere.json. Bruk JSON.stringify og JSON.parse. Pass på at filbanen peker til JSON-filen i 05_Expert, også når du kjører fra prosjektroten.
// 8. Bruk try/catch rundt filoperasjonene. Håndter også ukjent spiller-ID og ugyldig XP (negative tall eller verdier som ikke er tall).
// 9. Flytt spillerfunksjonene og filfunksjonene til egne .js-moduler. Bruk import/export og behold hovedfilen til testing.
// 10. Opprett Ola og Sam, gi dem 150 og 300 XP, vis listen, lagre den og les den inn igjen. Test deretter sletting. En interaktiv meny er valgfri.
//
// Forventet resultat / eksempel:
// Før sletting:
// 1. Sam: 300 XP
// 2. Ola: 150 XP
// Etter sletting av Ola: bare Sam gjenstår.
// Innlastede data skal stemme med de lagrede dataene.
//
// Hint: Bruk find(), filter(), sort(), node:fs/promises og async/await. En filbane relativ til import.meta.url kan brukes.
//
// Løsningsforslag:


import { createPlayer, addXP, deletePlayer, showLeaderboard, getPlayers, setPlayers } from './playerFunctions.js';
import { savePlayers, loadPlayers } from './fileFunctions.js';

const ola = createPlayer("Ola");
const sam = createPlayer("Sam");
addXP(ola.id, 150);
addXP(sam.id, 300);
console.log("Før sletting:");
showLeaderboard();
if (await savePlayers(getPlayers())) {
    const loaded = await loadPlayers();
    if (loaded !== null) {
        setPlayers(loaded);
        console.log("Innlastede spillere:");
        showLeaderboard();
    }
}
deletePlayer(ola.id);
console.log("Etter sletting:");
showLeaderboard();
