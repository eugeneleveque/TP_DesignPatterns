
// Exemple Abstract Factory – composants de vélos

// pour lancer le code client, il faut exécuter la commande suivante :
// npx ts-node Creation/Abstract_Factory/exemple-Abstract_Factory.ts

// === Interfaces abstraites des produits ===
interface Frame {
  getSpecs(): string;
}

interface Wheels {
  getSpecs(): string;
}

interface Pedals {
  getSpecs(): string;
}

// === Produits concrets pour vélos de route ===
class RoadFrame implements Frame {
  getSpecs(): string {
    return "Cadre de vélo de route 🏎️ — léger et aérodynamique";
  }
}

class RoadWheels implements Wheels {
  getSpecs(): string {
    return "Roues de vélo de route 🌟 — fines et rapides";
  }
}

class RoadPedals implements Pedals {
  getSpecs(): string {
    return "Pédales de route 🚴‍♂️ — optimisées pour la vitesse";
  }
}

// === Produits concrets pour vélos tout-terrain (VTT) ===
class MTBFrame implements Frame {
  getSpecs(): string {
    return "Cadre de VTT 🚵‍♂️ — robuste et absorbant les chocs";
  }
}

class MTBWheels implements Wheels {
  getSpecs(): string {
    return "Roues de VTT 🛞 — larges et adhérentes";
  }
}

class MTBPedals implements Pedals {
  getSpecs(): string {
    return "Pédales VTT 🔁 — antidérapantes et solides";
  }
}

// === Abstract Factory ===
interface BikeFactory {
  createFrame(): Frame;
  createWheels(): Wheels;
  createPedals(): Pedals;
}

// === Factories concrètes ===
class RoadBikeFactory implements BikeFactory {
  createFrame(): Frame {
    return new RoadFrame();
  }
  createWheels(): Wheels {
    return new RoadWheels();
  }
  createPedals(): Pedals {
    return new RoadPedals();
  }
}

class MTBBikeFactory implements BikeFactory {
  createFrame(): Frame {
    return new MTBFrame();
  }
  createWheels(): Wheels {
    return new MTBWheels();
  }
  createPedals(): Pedals {
    return new MTBPedals();
  }
}

// === Code client ===
function assembleBike(factory: BikeFactory) {
  const frame = factory.createFrame();
  const wheels = factory.createWheels();
  const pedals = factory.createPedals();

  console.log(frame.getSpecs());
  console.log(wheels.getSpecs());
  console.log(pedals.getSpecs());
}

console.log("=== Vélo de route ===");
assembleBike(new RoadBikeFactory());

console.log("\n=== VTT (Tout-Terrain) ===");
assembleBike(new MTBBikeFactory());