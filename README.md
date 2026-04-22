<div align="center">

# OpenClassrooms - Eco-Bliss-Bath
</div>

<p align="center">
    <img src="https://img.shields.io/badge/MariaDB-v11.7.2-blue">
    <img src="https://img.shields.io/badge/Symfony-v6.2-blue">
    <img src="https://img.shields.io/badge/Angular-v13.3.0-blue">
    <img src="https://img.shields.io/badge/docker--build-passing-brightgreen">
  <br><br><br>
</p>

# Prérequis
Pour démarrer cet applicatif web vous devez avoir les outils suivants:
- Docker
- NodeJs

# Installation et démarrage
Clonez le projet pour le récupérer
``` 
git clone https://github.com/OpenClassrooms-Student-Center/Eco-Bliss-Bath-V2.git
cd Eco-Bliss-Bath-V2
```
Pour démarrer l'API avec ça base de données.
```
docker compose up -d
```
# Pour démarrer le frontend de l'applicatif
Rendez-vous dans le dossier frontend
```
cd ./frontend
```
Installez les dépendances du projet
```
npm i
ou
npm install (si vous préférez)
```

# Lancer le frontend

Une fois les dépendances installées, lancez l’application Angular avec la commande :

```bash
ng serve
```

Puis ouvrez l’URL suivante dans votre navigateur :

```bash
http://localhost:4200/
```

L’application se recharge automatiquement après chaque modification du code source.

# Campagne de tests automatisés

Ce projet comprend une campagne de tests automatisés réalisée avec **Cypress** dans le cadre du projet 10 OpenClassrooms.

L’objectif de cette campagne est de vérifier le bon fonctionnement des fonctionnalités principales du site et d’identifier d’éventuelles anomalies sur les parcours critiques.

Les scénarios prioritaires retenus concernent :

- la connexion utilisateur ;
- la gestion du panier ;
- certains endpoints API ;
- un test de sécurité de type XSS sur les avis.

# Technologies utilisées pour les tests

- Cypress
- TypeScript
- Angular
- API Symfony
- MariaDB
- Docker

# Utilisation de Cypress

Cypress est utilisé pour :

- tester les endpoints API avec des requêtes HTTP ;
- automatiser des parcours utilisateur end-to-end ;
- vérifier les codes de réponse du serveur ;
- détecter des anomalies fonctionnelles et de sécurité.

## Ouvrir Cypress

Depuis le dossier frontend, lancez la commande :

```bash
npx cypress open
```

## Exécuter les tests en mode headless

```bash
npx cypress run
```

# Organisation des tests

Les tests sont regroupés dans le dossier `cypress/` selon plusieurs catégories :

- **tests API** : connexion, panier, produits, avis ;
- **tests fonctionnels** : parcours utilisateur ;
- **smoke tests** : vérifications rapides des éléments essentiels du site.

# Choix des scénarios automatisés

Deux scénarios ont été priorisés pour l’automatisation :

## Connexion

La connexion est le point d’entrée du parcours utilisateur.  
Elle permet l’accès aux fonctionnalités protégées et constitue un test fréquent, critique et simple à automatiser.

Tests réalisés :

- connexion avec un utilisateur valide ;
- connexion avec un utilisateur invalide ;
- récupération du token d’authentification.

## Panier

Le panier a un impact direct sur le parcours d’achat et sur le chiffre d’affaires.  
Il s’agit également d’une zone à risque, car plusieurs anomalies ont été observées pendant la campagne de test.

Tests réalisés :

- accès au panier avec et sans authentification ;
- ajout de produit au panier ;
- vérification de la cohérence du panier ;
- vérification de la gestion du stock.

# Tests réalisés

La campagne de test comprend notamment :

- un test API de connexion ;
- un test d’accès au panier avec et sans authentification ;
- un test de récupération d’une fiche produit ;
- un test d’ajout de produit au panier ;
- un test d’ajout d’avis ;
- un test XSS sur le champ commentaire des avis ;
- des tests fonctionnels sur la connexion et le panier ;
- des smoke tests.

# Sécurité – test XSS

Un test de type XSS a été réalisé sur le champ commentaire des avis avec la payload suivante :

```html
<script>console.log("XSS avis")</script>
```

Le script est accepté par l’API et le contenu est stocké sans filtrage côté backend.  
Cela peut indiquer une faille XSS stockée selon le comportement d’affichage côté frontend.

# Limitation constatée

Un test XSS sur la modification de la description d’un produit n’a pas été réalisé.  
Aucune route de type `PUT` ou `PATCH` permettant de modifier un produit n’est exposée dans l’API Swagger.

# Captures d’écran

Les captures de tests sont disponibles dans le dossier :

screenshots
- api.png
- e2e.png
- smoketests.png

# Résultat global

- fonctionnalités principales testées ;
- API globalement fonctionnelle ;
- anomalies critiques détectées sur le panier ;
- suspicion de faille XSS sur les avis.

# Conclusion

La version actuelle présente des anomalies importantes, notamment sur :

- la gestion du panier ;
- la cohérence des stocks.

**Décision : NO GO**

# Auteur

Projet réalisé par **Yamine** dans le cadre du projet 10 OpenClassrooms.