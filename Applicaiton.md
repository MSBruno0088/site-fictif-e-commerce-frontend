# E-commerce site fictif

Note: je pas fini de planifier tout ça

## TODO
### - Créer le système de comptes
le système de produts depent de ça
### - continuer à construire et planifier le backend simulé
### - créer des tests pour valider le backend simulé


## Vision generale
c'est une application qui simule un commerce en ligne de vêtements
en vue que c'est une simulation, la partie "serveur" sera dans le dosier `./src/backend`

## Principaux fonctionalité 
### visiteurs
- chercher, filtrer des produits, et créer un compte client
### clients
- chercher, filtrer, ajouter et supprimer de leur panier, et commander des protuits désirés dans leur panier
### gestionaires
- faire la gestion des produits


## Systèmes
### Comptes
Un systeme de "comptes" est necessaire pour permetre aux utilisateurs de s'identifier mais aussi de séparrer le role de chaque utilisateur de cette application

#### @ Visiteurs
les visiteurs pouront chercher et filtrer les produits, mais ne pouront pas gérér leurs panier ni commander

#### @ Clients
les clients pouront faire tout ce que les visiteurs peuvent, 
mais aussi gérer leurs panier et commander des produits dans le panier


#### @ Gestionaires
les gestionaire peuvent faire tout ce que les visiteurs peuvent, mais aussi de faire la gestion des produits, ce système est expliqué ci-dessous

### Gestion de produits
c'est un système disponibilité de produits de la façon plus simple possible

#### @ Visiteurs 
pouront avoir des information sur ce produits

#### @ client 
pouront avoir les information ajouter des produits de leur panier et commander 

#### @ Gestionaires 
pouront ajouter e enléver des produits 

### Filtrage de produits
c'est un système disponible à tous les type d'utilisateurs, les permet d'avoir que des produits que suivent certaines caractéristiques



### backend
le backend sera simulé, et tout le code sera dans le dosier `backend`
voici une rapide explicaition des dosiers

#### - entities
ce doisier contient les "type" ou les "modéle" de données de cette application, represente chaque "entité" de ce programe (model)

#### - repositories
c'est ou on va stocker chaque tipe de donné (model)

#### - presenters
logique de présentation, le filtrage de produits
