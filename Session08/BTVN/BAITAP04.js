const players = [
    "Messi - Forward - 30",
    "Ronaldo - Forward - 28",
    "Neymar - Forward - 20",
    "De Bruyne - Midfielder - 15",
    "Kante - Midfielder - 5",
    "Van Dijk - Defender - 8",
    "Alisson - Goalkeeper - 1"
];

function getReversedNames(players) {
    return players
        .map(player => player.split(" - ")[0]) 
        .reverse(); 
}

let result = getReversedNames(players);
console.log(result);