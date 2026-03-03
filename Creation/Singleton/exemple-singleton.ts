// pour lancer le code client, il faut exécuter la commande suivante :
// npx ts-node Creation/Singleton/exemple-singleton.ts

class ScoreBoard {
    private static instance: ScoreBoard;

    private homeTeamScore: number = 4;
    private awayTeamScore: number = 5;

    // Constructeur privé → impossible de faire new ScoreBoard()
    private constructor() {
        console.log("Initialisation du tableau des scores...");
    }
    // Point d’accès global unique
    public static getInstance(): ScoreBoard {
        if (!ScoreBoard.instance) {
            ScoreBoard.instance = new ScoreBoard();
        }
        return ScoreBoard.instance;
    }

    public goalHomeTeam(): void {
        this.homeTeamScore;
    }

    public goalAwayTeam(): void {
        this.awayTeamScore;
    }

    public getScore(): string {
        return `${this.homeTeamScore} - ${this.awayTeamScore}`;
    }
}

/* === CODE CLIENT === */

const board1 = ScoreBoard.getInstance();
board1.goalHomeTeam();

const board2 = ScoreBoard.getInstance();
board2.goalAwayTeam();

console.log("Score :", board2.getScore());
console.log("Même instance ?", board1 === board2);
