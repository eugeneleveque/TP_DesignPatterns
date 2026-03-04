// Exemple du pattern Adapter (Adaptateur)

// pour lancer le code client, il faut exécuter la commande suivante :
// npx ts-node Structure/Adapter/exemple-Adapter.ts

/** Contexte : application de suivi vélo
 *
 * Le client attend un capteur moderne en km/h et km,
 * mais on possède un capteur qui travaille en mph et miles.
 * L'adaptateur traduit les données.
 */

// ===== Target =====
interface BikeTracker {
    getSpeedKmh(): number;
    getDistanceKm(): number;
}

// ===== Implémentation moderne compatible =====
class ModernBikeTracker implements BikeTracker {
    constructor(
        private speedKmh: number,
        private distanceKm: number
    ) {}

    public getSpeedKmh(): number {
        return this.speedKmh;
    }

    public getDistanceKm(): number {
        return this.distanceKm;
    }
}

// ===== Adaptee (ancien capteur incompatible) =====
class LegacyBikeSensor {
    constructor(
        private speedMph: number,
        private distanceMiles: number
    ) {}

    public getSpeedMph(): number {
        return this.speedMph;
    }

    public getDistanceMiles(): number {
        return this.distanceMiles;
    }
}

// ===== Adapter =====
class LegacyBikeSensorAdapter implements BikeTracker {
    constructor(private legacySensor: LegacyBikeSensor) {}

    public getSpeedKmh(): number {
        const mph = this.legacySensor.getSpeedMph();
        return parseFloat((mph * 1.60934).toFixed(2));
    }

    public getDistanceKm(): number {
        const miles = this.legacySensor.getDistanceMiles();
        return parseFloat((miles * 1.60934).toFixed(2));
    }
}

// ===== Client =====
function displayRideStats(tracker: BikeTracker): void {
    console.log(`Vitesse : ${tracker.getSpeedKmh()} km/h`);
    console.log(`Distance : ${tracker.getDistanceKm()} km`);
}

// ===== Test avec capteur moderne =====
console.log("=== Capteur moderne ===");
const modernTracker = new ModernBikeTracker(28.5, 14.2);
displayRideStats(modernTracker);

// ===== Test avec ancien capteur via adaptateur =====
console.log("\n=== Ancien capteur + adaptateur ===");
const legacySensor = new LegacyBikeSensor(18, 10); // 18 mph / 10 miles
const adaptedTracker = new LegacyBikeSensorAdapter(legacySensor);
displayRideStats(adaptedTracker);