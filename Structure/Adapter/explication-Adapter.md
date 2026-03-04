# 📘 Adaptateur — Patron de conception

## 📌 Nom du pattern

Le nom du pattern est Adaptateur.  
On parle d’un patron de conception structurel.

---

## 🎯 Problème qu’il résout

On utilise ce pattern quand on a déjà deux éléments qui devraient collaborer, mais que leurs interfaces ne sont pas compatibles.

Par exemple, on peut avoir :

- un code client qui attend une interface moderne ;
- et une ancienne classe ou une librairie externe qui expose une interface différente.

Sans adaptateur, on devrait modifier le code client ou réécrire l’ancien composant, ce qui n’est pas toujours possible ni souhaitable. L’Adaptateur résout ce problème en servant d’intermédiaire entre les deux.

---

## 🧠 Principe de fonctionnement

Le principe est qu’on crée une classe intermédiaire appelée adaptateur.

Cette classe :

- expose l’interface attendue par le client ;
- encapsule l’objet existant ;
- traduit les appels, les paramètres ou les formats avant de les transmettre à l’objet encapsulé.

Autrement dit, on ne change ni le client ni le composant existant : on ajoute juste une couche de compatibilité entre les deux.

---

## 🏗 Structure (rôles des classes)

On retrouve généralement les rôles suivants :

- Client :  
  C’est le code qui utilise une interface précise pour travailler.

- Target :  
  C’est l’interface attendue par le client.

- Adaptee :  
  C’est la classe existante qu’on veut réutiliser, mais dont l’interface n’est pas compatible.

- Adapter :
  C’est la classe qui implémente l’interface `Target` et qui encapsule un `Adaptee` pour traduire les appels.

Grâce à cette structure, on garde le client indépendant de l’ancienne interface.

---

## 📈 Avantages

Avec ce pattern, on obtient plusieurs avantages :

- on réutilise du code existant sans le modifier ;
- on évite de casser le code client ;
- on isole la logique de conversion dans une classe dédiée ;
- on peut intégrer plus facilement du code hérité ou des APIs externes.

C’est justement pour cela que ce pattern est très utilisé quand on travaille avec du code ancien ou des bibliothèques tierces.

---

## ⚠️ Inconvénients

Ce pattern a aussi quelques limites :

- on ajoute une couche de complexité supplémentaire ;
- on multiplie les classes ;
- si on abuse des adaptateurs, l’architecture peut devenir moins lisible.

Dans un cas simple, cette abstraction peut être plus lourde qu’une petite conversion directe.

---

## 🧩 Cas d’usage réel possible

On peut utiliser l’Adaptateur dans des cas très concrets, par exemple :

- brancher une nouvelle interface sur un ancien système ;
- connecter une application moderne à une API externe dont le format ne correspond pas ;
- convertir des unités (miles vers kilomètres, XML vers JSON, etc.) ;
- intégrer un ancien capteur de vélo dans une application moderne de suivi sportif.

C’est un très bon choix dès qu’on veut faire collaborer deux composants qui ne “parlent pas la même langue”.
