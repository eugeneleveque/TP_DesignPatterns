# 📘 Builder — Patron de conception

## 📌 Nom du pattern

Le nom du pattern est Builder (appelé aussi Monteur). C’est un patron de conception créationnel.

## 🎯 Problème qu’il résout

On utilise ce pattern quand on doit créer un objet complexe, avec beaucoup d’options, d’étapes ou de combinaisons possibles. Sans Builder, on finit souvent avec :

- un constructeur énorme rempli de paramètres ;
- plusieurs constructeurs difficiles à lire ;
- ou du code d’initialisation dispersé un peu partout dans le code client.

Le Builder résout donc le problème de la construction compliquée d’un objet, en évitant de tout concentrer dans un seul constructeur.

## 🧠 Principe de fonctionnement

Le principe est simple : on sépare la construction de l’objet de sa représentation finale.
Au lieu de créer directement l’objet complet avec new, on passe par un builder qui ajoute les éléments étape par étape.

On peut ainsi :

- construire l’objet progressivement ;
- réutiliser les mêmes étapes pour obtenir différentes variantes ;
- garder le produit caché tant qu’il n’est pas prêt.

Dans beaucoup d’implémentations, les méthodes du builder permettent aussi le chaînage (par exemple setX().setY().build()).

## 🏗 Structure (rôles des classes)

On retrouve généralement les rôles suivants :

- Product :
  C’est l’objet final que l’on veut construire.

- Builder :
  C’est l’interface ou la classe qui définit les étapes de construction.

- Concrete Builder :
  C’est l’implémentation concrète du builder. Il stocke l’état en cours de construction et fabrique le produit final.

- Director (optionnel) :
  Il orchestre les étapes dans un ordre précis pour produire des versions prêtes à l’emploi.

- Client :
  Il utilise le builder directement, ou passe par le director, pour récupérer le produit final.

## 📈 Avantages

Avec Builder, on obtient plusieurs avantages :

- on construit des objets complexes plus proprement ;
- on évite les constructeurs trop lourds ;
- on peut créer plusieurs variantes avec le même processus ;
- on améliore la lisibilité du code ;
- on peut mieux contrôler les étapes de fabrication.

## ⚠️ Inconvénients

Ce pattern a aussi quelques limites :

- on ajoute plus de classes et donc plus de structure ;
- il peut être trop lourd pour des objets très simples ;
- si on multiplie les builders inutilement, on complexifie le projet.

## 🧩 Cas d’usage réel possible

On peut utiliser Builder quand on doit créer un objet avec beaucoup d’options, par exemple :

- a configuration d’un vélo avec cadre, taille de roues, suspension, freins, éclairage, porte-bidon ;
- la création d’une voiture avec plusieurs composants et finitions ;
- la construction d’un objet de configuration dans une application ;
- la génération d’un document complexe étape par étape.
