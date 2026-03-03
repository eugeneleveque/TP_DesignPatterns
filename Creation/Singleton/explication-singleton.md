# Explication Singleton

## Introduction

Un Singleton est un objet qui a une seule instance et qui est accessible partout dans le programme. Il est utilisé pour garantir que l'objet n'est pas créé plusieurs fois et qu'il est disponible partout dans le programme.

## Problématique

Dans certaines situations, il est nécessaire de contrôler le nombre d’instances d’une classe,
par exemple pour :

- partager une ressource unique (connexion base de données, configuration, etc.)
- éviter des états contradictoires dans différentes parties de l’application

Un constructeur classique crée toujours un nouvel objet, ce qui empêche de garantir l’unicité.
Le patron Singleton résout ce problème en centralisant la création de l’instance.

## Solution

Pour implémenter un Singleton :

1- Privatiser le constructeur → aucune création externe possible.

2- Créer une méthode statique (souvent getInstance)
Elle crée l’instance au premier appel et renvoie toujours la même instance par la suite.

## Composants du pattern

1- Instance unique

Une variable statique stocke l’unique instance de la classe.

2- Accès global

Une méthode statique accessible partout dans l’application pour récupérer l’instance.

## 👍 Avantages

- Assure une instance unique d’une classe.
- Fournit un point d’accès global à cette instance.
- Permet de centraliser des ressources partagées (configuration, cache, logs, etc.).

## 👎 Inconvénients

- Peut violer le principe de responsabilité unique.
- Introduit un état global, ce qui peut rendre le code difficile à tester ou à modulariser.
- introduit des dépendances cachées
- Complique les tests unitaires.
