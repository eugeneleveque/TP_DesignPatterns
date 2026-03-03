// Exemple Builder / Monteur

// pour lancer le code client, il faut exécuter la commande suivante :
// npx ts-node Creation/Builder/exemple-Builder.ts

// Construction d'un vélo étape par étape

// ===== Product =====
class Bike {
    public type: string = "";
    public frame: string = "";
    public wheelSize: number = 0;
    public suspension: boolean = false;
    public brakes: string = "";
    public lights: boolean = false;
    public bottleHolder: boolean = false;

    public describe(): string {
        return [
            `Type : ${this.type}`,
            `Cadre : ${this.frame}`,
            `Taille des roues : ${this.wheelSize}"`,
            `Suspension : ${this.suspension ? "oui" : "non"}`,
            `Freins : ${this.brakes}`,
            `Lumières : ${this.lights ? "oui" : "non"}`,
            `Porte-bidon : ${this.bottleHolder ? "oui" : "non"}`
        ].join("\n");
    }
}

// ===== Builder =====
interface BikeBuilder {
    reset(): void;
    setType(type: string): this;
    setFrame(frame: string): this;
    setWheelSize(size: number): this;
    setSuspension(suspension: boolean): this;
    setBrakes(brakes: string): this;
    setLights(lights: boolean): this;
    setBottleHolder(bottleHolder: boolean): this;
    build(): Bike;
}

// ===== Concrete Builder =====
class ConcreteBikeBuilder implements BikeBuilder {
    private bike: Bike;

    constructor() {
        this.bike = new Bike();
    }

    public reset(): void {
        this.bike = new Bike();
    }

    public setType(type: string): this {
        this.bike.type = type;
        return this;
    }

    public setFrame(frame: string): this {
        this.bike.frame = frame;
        return this;
    }

    public setWheelSize(size: number): this {
        this.bike.wheelSize = size;
        return this;
    }

    public setSuspension(suspension: boolean): this {
        this.bike.suspension = suspension;
        return this;
    }

    public setBrakes(brakes: string): this {
        this.bike.brakes = brakes;
        return this;
    }

    public setLights(lights: boolean): this {
        this.bike.lights = lights;
        return this;
    }

    public setBottleHolder(bottleHolder: boolean): this {
        this.bike.bottleHolder = bottleHolder;
        return this;
    }

    public build(): Bike {
        const result = this.bike;
        this.reset(); // prêt pour une nouvelle construction
        return result;
    }
}

// ===== Director (optionnel) =====
class BikeDirector {
    public buildCityBike(builder: BikeBuilder): Bike {
        builder.reset();
        return builder
            .setType("Vélo de ville")
            .setFrame("Aluminium confort")
            .setWheelSize(28)
            .setSuspension(false)
            .setBrakes("Patins")
            .setLights(true)
            .setBottleHolder(true)
            .build();
    }

    public buildMountainBike(builder: BikeBuilder): Bike {
        builder.reset();
        return builder
            .setType("VTT")
            .setFrame("Aluminium renforcé")
            .setWheelSize(29)
            .setSuspension(true)
            .setBrakes("Disques hydrauliques")
            .setLights(false)
            .setBottleHolder(true)
            .build();
    }
}

// ===== Client =====
const builder = new ConcreteBikeBuilder();
const director = new BikeDirector();

// Vélo standard via le Director
const cityBike = director.buildCityBike(builder);
console.log("=== Vélo standard (Director) ===");
console.log(cityBike.describe());

// Vélo personnalisé construit manuellement
const customBike = builder
    .setType("BMX")
    .setFrame("Acier compact")
    .setWheelSize(20)
    .setSuspension(false)
    .setBrakes("U-brake")
    .setLights(false)
    .setBottleHolder(false)
    .build();

console.log("\n=== Vélo personnalisé (Builder direct) ===");
console.log(customBike.describe());