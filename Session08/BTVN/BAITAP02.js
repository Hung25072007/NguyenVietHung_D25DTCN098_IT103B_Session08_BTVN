
const players = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson"
];

function getUpperNames(playerNames) {
    let upperNames = playerNames.map(function(name) {
        return name.toUpperCase();
    });

    return upperNames;
}

getUpperNames(players);