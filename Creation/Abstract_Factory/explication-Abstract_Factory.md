# Abstract Factory

## 📌 Nom du pattern

Abstract Factory (Fabrique abstraite)

---

## 🎯 Problème qu’il résout

On se retrouve parfois dans une situation où on doit créer des objets appartenant à une même famille cohérente, par exemple différents composants d’un système ou différents équipements sportifs qui doivent être compatibles entre eux.

Sans ce pattern, on écrirait du code client qui dépend directement des classes concrètes, ce qui :

- rend difficile le changement ou l’ajout de nouvelles variantes,
- couplerait le code à des implémentations spécifiques,
- complique les tests et la maintenabilité.

Le patron Abstract Factory permet de créer des familles d’objets liés sans préciser leurs classes concrètes.

---

## 🧠 Principe de fonctionnement

Le principe est qu’on définit une interface abstraite qui décrit les méthodes de création pour chaque type de produit d’une famille.  
Ensuite, on crée plusieurs factories concrètes qui implémentent cette interface pour chacune des familles possibles.

Le code client ne connaît jamais les classes concrètes à l’intérieur : il utilise simplement l’interface de la factory abstraite, qui lui retourne des objets concrets compatibles entre eux.

---

## 🏗️ Structure (rôles des classes)

Voici les rôles qu’on retrouve dans ce pattern :

- Produit abstrait (Abstract Product)
  Une interface ou un type abstrait qui définit ce que chaque produit doit posséder.

- Produit concret (Concrete Product)
  Une implémentation concrète pour chaque variante d’un type de produit.

- Fabrique abstraite (Abstract Factory)
  Une interface qui déclare les méthodes de création pour chaque type de produit dans la famille.

- Fabriques concrètes (Concrete Factories)\*\*
  Les classes concrètes qui implémentent l’interface de la fabrique et qui produisent les objets concrets associés à une famille.

- Client
  Le code qui demande des produits à la fabrique abstraite sans connaître les types concrets.

---

## 📈 Avantages

On utilise ce pattern pour plusieurs bénéfices :

- Permet de créer des familles d’objets cohérentes dont les produits sont compatibles entre eux.
- On peut ajouter facilement de nouvelles familles de produits sans modifier le code client.
- Le client reste indépendant des classes concrètes (faible couplage).

---

## ⚠️ Inconvénients

Même si le pattern apporte une bonne modularité, il peut aussi :

- Introduire beaucoup d’interfaces et de classes même pour des systèmes simples.
- Ajouter une complexité inutile dans des cas où on n’a qu’une seule famille de produits.

---

## 🧩 Cas d’usage réel possible

On peut appliquer ce pattern dans plusieurs contextes métiers, par exemple :

- La création de composants d’un vélo selon une catégorie (route vs tout-terrain) car chaque famille a des composants compatibles (cadre, roues, pédales).
- La configuration d’une interface utilisateur selon une charte graphique différent (style sombre vs style clair).
- La génération de produits pour une boutique en ligne où chaque collection produit plusieurs types de produits
