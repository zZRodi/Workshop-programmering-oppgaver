import { randomUUID } from 'node:crypto';
let players = [];
export function getPlayers() { return players; }
export function setPlayers(data) { players = data; }
export function createPlayer(name) {
    const player = { id: randomUUID(), name, xp: 0 };
    players.push(player);
    return player;
}
export function addXP(id, amount) {
    const player = players.find(p => p.id === id);
    if (!player) { console.error("Ukjent spiller-ID"); return false; }
    if (!Number.isFinite(amount) || amount < 0) {
        console.error("Ugyldig XP"); return false;
    }
    player.xp += amount;
    return true;
}
export function deletePlayer(id) {
    if (!players.some(p => p.id === id)) {
        console.error("Ukjent spiller-ID"); return false;
    }
    players = players.filter(p => p.id !== id);
    return true;
}
export function showLeaderboard() {
    const sorted = [...players].sort((a, b) => b.xp - a.xp);
    sorted.forEach((p, i) => console.log(`${i + 1}. ${p.name}: ${p.xp} XP`));
}
