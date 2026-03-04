// Exemple du pattern Decorator (Décorateur)

// pour lancer le code client, il faut exécuter la commande suivante :
// npx ts-node Structure/Decorator/exemple-Decorator.ts

// Contexte : personnalisation d'un vélo
// On part d'un vélo simple, puis on ajoute des options
// en l'entourant de décorateurs.


// ===== Component =====
interface Bike {
    getDescription(): string;
    getPrice(): number;
}

// ===== Concrete Component =====
class BasicBike implements Bike {
    public getDescription(): string {
        return "Vélo de base";
    }

    public getPrice(): number {
        return 300;
    }
}

// ===== Base Decorator =====
abstract class BikeDecorator implements Bike {
    constructor(protected bike: Bike) {}

    public getDescription(): string {
        return this.bike.getDescription();
    }

    public getPrice(): number {
        return this.bike.getPrice();
    }
}

// ===== Concrete Decorators =====
class LightDecorator extends BikeDecorator {
    public getDescription(): string {
        return this.bike.getDescription() + " + éclairage LED";
    }

    public getPrice(): number {
        return this.bike.getPrice() + 40;
    }
}

class BottleHolderDecorator extends BikeDecorator {
    public getDescription(): string {
        return this.bike.getDescription() + " + porte-bidon";
    }

    public getPrice(): number {
        return this.bike.getPrice() + 15;
    }
}

class SuspensionDecorator extends BikeDecorator {
    public getDescription(): string {
        return this.bike.getDescription() + " + suspension renforcée";
    }

    public getPrice(): number {
        return this.bike.getPrice() + 120;
    }
}

class BasketDecorator extends BikeDecorator {
    public getDescription(): string {
        return this.bike.getDescription() + " + panier avant";
    }

    public getPrice(): number {
        return this.bike.getPrice() + 35;
    }
}

// ===== Client =====
function displayBike(bike: Bike): void {
    console.log(`Description : ${bike.getDescription()}`);
    console.log(`Prix : ${bike.getPrice()} €`);
}

// ===== Tests =====
console.log("=== Vélo simple ===");
const basicBike = new BasicBike();
displayBike(basicBike);

console.log("\n=== Vélo avec éclairage + porte-bidon ===");
const cityBike = new BottleHolderDecorator(
    new LightDecorator(new BasicBike())
);
displayBike(cityBike);

console.log("\n=== Vélo complet avec plusieurs options ===");
const customBike = new BasketDecorator(
    new SuspensionDecorator(
        new BottleHolderDecorator(
            new LightDecorator(new BasicBike())
        )
    )
);
displayBike(customBike);