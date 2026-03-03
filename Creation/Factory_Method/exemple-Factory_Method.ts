// pour lancer le code client, il faut exécuter la commande suivante :
// npx ts-node Creation/Factory_Method/exemple-Factory_Method.ts
/**
 * Exemple Factory Method appliqué au sport
 * 
 * On veut créer des équipements sportifs adaptés à chaque discipline.
 * Le client demande l'équipement via une "factory",
 * sans connaître la classe concrète créée.
 */

// Produit (Interface)
interface Equipment {
    use(): string;
}

// Produits Concrets (différents équipements)

class BMXHelmet implements Equipment {
    public use(): string {
        return "Casque de BMX";
    }
}

class Skateboard implements Equipment {
    public use(): string {
        return "Planche de skate";
    }
}

class SurfBoard implements Equipment {
    public use(): string {
        return "Planche de surf";
    }
}

// Créateur (Factory Method)

abstract class SportsEquipmentFactory {
    // Méthode de création qui sera définie par chaque usine
    public abstract createEquipment(): Equipment;

    public getEquipmentUse(): string {
        const equipment = this.createEquipment();
        return equipment.use();
    }
}

// Créateurs Concrets

class BMXEquipmentFactory extends SportsEquipmentFactory {
    public createEquipment(): Equipment {
        return new BMXHelmet();
    }
}

class SkateEquipmentFactory extends SportsEquipmentFactory {
    public createEquipment(): Equipment {
        return new Skateboard();
    }
}

class SurfEquipmentFactory extends SportsEquipmentFactory {
    public createEquipment(): Equipment {
        return new SurfBoard();
    }
}

// Code Client

const bmxFactory = new BMXEquipmentFactory();
console.log(bmxFactory.getEquipmentUse());

const skateFactory = new SkateEquipmentFactory();
console.log(skateFactory.getEquipmentUse());

const surfFactory = new SurfEquipmentFactory();
console.log(surfFactory.getEquipmentUse());

// Résultat attendu :
//
// Casque de BMX
// Planche de skate
// Planche de surf