# Explication Singleton

## Introduction

Le Factory Method est un patron de conception créationnel qui :

- Définit une interface pour créer des objets,
- Mais laisse les sous-classes décider quelle classe concrète instancier.

Ce pattern permet de déléguer la création d’objets à des classes spécialisées, ce qui rend le code plus extensible et flexible.

## Problématique

Dans une application, il arrive qu’on veuille créer des objets d’une même catégorie, sans que le code client ait à connaître les classes exactes à instancier.

Exemple :

créer des véhicules (Truck, Ship)

créer des équipements sportifs (BMXHelmet, Skateboard, etc.)

créer des pages ou des sprites dans un jeu

Si le client fait directement new ClasseConcrete() partout, alors :

❌ Le code est fortement couplé aux classes concrètes
❌ Il devient difficile d’ajouter une nouvelle variante

Le Factory Method résout ce problème en isolant la logique de création.

## Solution

Le pattern propose :

Une interface ou classe abstraite Factory

Une méthode de création d’objet (createProduct)

Des Factories spécialisées qui implémentent cette méthode pour créer des produits spécifiques

Le client utilise la factory, mais ne connaît pas la classe concrète qu’il reçoit.

## Composants du pattern

- Interface ou classe abstraite Factory
- Méthode de création d’objet (createProduct)
- Factories spécialisées qui implémentent cette méthode pour créer des produits spécifiques
- Le client utilise la factory, mais ne connaît pas la classe concrète qu’il reçoit.

## 👍 Avantages

✅ Favorise l’ouverture à l’extension sans modifier le code client
✅ Isolait la logique de création des objets
✅ Facilite l’ajout de nouvelles variantes sans casser le client

## 👎 Inconvénients

❌ Peut introduire plus de classes et abstractions
❌ Si mal utilisé, peut complexifier un système simple
