const players = [
    "Messi - Forward - 30 - 10",
    "Ronaldo - Forward - 32 - 8",
    "Neymar - Forward - 25 - 13",
    "De Bruyne - Midfielder - 10 - 23",
    "Kante - Midfielder - 3 - 4",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1"
];

function reportTopPerformers(minPerformance, players) {

    const filtered = players
        .map(player => {
            const [name, , goals, assists] = player.split(" - ");
            return {
                name,
                performance: Number(goals) + Number(assists)
            };
        })
        .filter(player => player.performance >= minPerformance);

    filtered
        .map(player => `${player.name}: ${player.performance}`)
        .forEach(line => console.log(line));

    const totalPerformance = filtered
        .reduce((sum, player) => sum + player.performance, 0);

    console.log(`Tổng hiệu suất: ${totalPerformance}`);

    return totalPerformance;
}

reportTopPerformers(30, players);
reportTopPerformers(20, players);
reportTopPerformers(50, players);