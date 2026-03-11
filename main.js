// Variables globales
let duree = 1000; // Durée d'attente en millisecondes (1 seconde)
let conteneurBlocs = document.querySelector(".blocs-jeu-memoire"); // Sélection du conteneur de blocs du jeu
let blocs = Array.from(conteneurBlocs.children); // Convertit les enfants du conteneur en tableau
let plageOrdre = Array.from(Array(blocs.length).keys()); // Crée un tableau d'indices [0, 1, 2, ..., n-1]
let codeKonami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']; // Séquence du code Konami
let indexKonami = 0; // Indice pour suivre la progression dans le code Konami

// Fonction pour démarrer le jeu
document.querySelector(".boutons-controle span").onclick = function() {
    // Demande le nom du joueur
    let votreNom = prompt("Quel est votre nom ?");

    // Affiche "Inconnu" si le nom est vide ou annulé
    if (votreNom == null || votreNom == "") {
        document.querySelector(".nom span").innerHTML = 'Inconnu';
    } else {
        document.querySelector(".nom span").innerHTML = votreNom;
    }

    // Supprime l'écran de contrôle après le démarrage
    document.querySelector(".boutons-controle").remove();

    // Mélange les cartes
    shuffle(plageOrdre);

    // Applique l'ordre mélangé aux blocs et ajoute un événement de clic
    blocs.forEach((bloc, index) => {
        bloc.style.order = plageOrdre[index];
        bloc.addEventListener('click', () => retournerBloc(bloc));
    });
};

// Fonction pour révéler temporairement toutes les cartes (utilisée avec le code Konami)
function revelerToutesLesCartes() {
    blocs.forEach(bloc => {
        if (!bloc.classList.contains('a-une-correspondance')) {
            bloc.classList.add('est-retourne');
        }
    });

    // Cache les cartes après un délai
    setTimeout(() => {
        blocs.forEach(bloc => {
            if (!bloc.classList.contains('a-une-correspondance')) {
                bloc.classList.remove('est-retourne');
            }
        });
    }, 1000);
}

// Écouteur d'événements pour le code Konami
document.addEventListener('keydown', (e) => {
    // Vérifie si la touche appuyée correspond à l'étape actuelle du code Konami
    if (e.key === codeKonami[indexKonami]) {
        indexKonami++;
        // Si le code est entièrement saisi, révèle toutes les cartes
        if (indexKonami === codeKonami.length) {
            revelerToutesLesCartes();
            indexKonami = 0;
        }
    } else {
        indexKonami = 0; // Réinitialise si une touche incorrecte est pressée
    }
});

// Fonction pour retourner une carte
function retournerBloc(blocSelectionne) {
    // Empêche de retourner une carte déjà retournée ou avec une correspondance
    if (blocSelectionne.classList.contains('est-retourne') || blocSelectionne.classList.contains('a-une-correspondance')) {
        return;
    }

    blocSelectionne.classList.add('est-retourne'); // Retourne la carte sélectionnée

    // Récupère toutes les cartes actuellement retournées
    let tousLesBlocsRetournes = blocs.filter(blocRetourne => blocRetourne.classList.contains('est-retourne'));

    // Si deux cartes sont retournées, vérifie si elles correspondent
    if (tousLesBlocsRetournes.length === 2) {
        arreterClic();
        verifierBlocsCorrespondants(tousLesBlocsRetournes[0], tousLesBlocsRetournes[1]);
    }
}

// Fonction pour désactiver temporairement les clics
function arreterClic() {
    conteneurBlocs.classList.add('pas-de-clic'); // Ajoute la classe pour bloquer les clics
    setTimeout(() => {
        conteneurBlocs.classList.remove('pas-de-clic'); // Réactive les clics après la durée spécifiée
    }, duree);
}

// Fonction pour vérifier si le jeu est terminé
function verifierFinDeJeu() {
    let toutesCorrespondances = blocs.every(bloc => bloc.classList.contains('a-une-correspondance'));

    if (toutesCorrespondances) {
        let nombreEssais = document.querySelector('.essais span').innerHTML;
        setTimeout(() => {
            alert(`Vous avez gagné avec ${nombreEssais} essais incorrects !`);
        }, 500);
    }
}



// Fonction pour vérifier si deux blocs correspondent
function verifierBlocsCorrespondants(premierBloc, deuxiemeBloc) {
    let elementEssais = document.querySelector('.essais span');

    if (premierBloc.dataset.technologie === deuxiemeBloc.dataset.technologie) {
        premierBloc.classList.remove('est-retourne');
        deuxiemeBloc.classList.remove('est-retourne');

        premierBloc.classList.add('a-une-correspondance');
        deuxiemeBloc.classList.add('a-une-correspondance');

        // Vérifie si le jeu est terminé
        verifierFinDeJeu();

    } else {
        elementEssais.innerHTML = parseInt(elementEssais.innerHTML) + 1;

        setTimeout(() => {
            premierBloc.classList.remove('est-retourne');
            deuxiemeBloc.classList.remove('est-retourne');
        }, duree);
    }
}

// Fonction pour mélanger un tableau (algorithme de Fisher-Yates)
function shuffle(tableau) {
    let actuel = tableau.length, temp, aleatoire;

    while (actuel > 0) {
        aleatoire = Math.floor(Math.random() * actuel); // Sélectionne un index aléatoire
        actuel--;

        // Échange les éléments
        temp = tableau[actuel];
        tableau[actuel] = tableau[aleatoire];
        tableau[aleatoire] = temp;
    }

    return tableau;
}

// L3 MIASHS 
// ARDACHAM Mahamat, LOUCHENI Lounes & HAMDOUNI Thilelli