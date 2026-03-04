# 📘 Décorateur — Patron de conception

## 📌 Nom du pattern

Le nom du pattern est Décorateur.  
On parle d’un patron de conception structurel.

---

## 🎯 Problème qu’il résout

On utilise ce pattern quand on veut ajouter des fonctionnalités à un objet sans modifier sa classe de base.

Sans ce pattern, on finit souvent par :

- multiplier les sous-classes ;
- créer une hiérarchie difficile à maintenir ;
- ou modifier une classe existante pour chaque nouveau besoin.

Le Décorateur résout ce problème en nous permettant d’ajouter des comportements au cas par cas, de manière plus souple.

---

## 🧠 Principe de fonctionnement

Le principe est qu’on prend un objet existant et qu’on le wrap dans un autre objet appelé décorateur.

Ce décorateur :

- implémente la même interface que l’objet d’origine ;
- garde une référence vers l’objet qu’il emballe ;
- ajoute son propre comportement avant ou après avoir délégué l’appel à l’objet encapsulé.

Comme les décorateurs et l’objet décoré partagent la même interface, on peut empiler plusieurs décorateurs les uns sur les autres.

---

## 🏗 Structure (rôles des classes)

On retrouve généralement les rôles suivants :

- Component:  
  C’est l’interface commune utilisée par le client.

- Concrete Component :  
  C’est l’objet de base, avec le comportement principal.

- Base Decorator :
  C’est une classe intermédiaire qui implémente la même interface et stocke une référence vers l’objet décoré.

- Concrete Decorators :  
  Ce sont les décorateurs concrets qui ajoutent chacun un comportement spécifique.

- Client :
  C’est le code qui manipule les objets via l’interface commune, sans dépendre des classes concrètes.

Cette structure permet de garder une interface uniforme, même quand on ajoute des couches de comportement.

---

## 📈 Avantages

Avec ce pattern, on obtient plusieurs avantages :

- on ajoute des comportements dynamiquement ;
- on évite une explosion du nombre de sous-classes ;
- on peut combiner plusieurs fonctionnalités librement ;
- on respecte mieux le principe ouvert/fermé, car on étend le comportement sans modifier la classe existante.

C’est un pattern très utile quand on veut composer des fonctionnalités de façon modulaire.

---

## ⚠️ Inconvénients

Ce pattern a aussi quelques limites :

- on ajoute plus de petites classes ;
- une pile de décorateurs peut rendre l’exécution moins lisible ;
- le débogage peut devenir plus difficile si on enchaîne beaucoup de couches.

Dans un cas très simple, ce pattern peut sembler plus lourd qu’une solution directe.

---

## 🧩 Cas d’usage réel possible

On peut utiliser le Décorateur dans des cas concrets comme :

- ajouter des options sur un vélo (éclairage, panier, suspension, porte-bidon) ;
- enrichir un système de notifications ;
- ajouter de la compression, du chiffrement ou du buffering autour d’une source de données ;
- empiler des comportements autour d’un flux ou d’un service.

On l’utilise dès qu’on veut enrichir un objet progressivement, sans changer sa structure de base.
