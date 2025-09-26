import './bootstrap'; // Importe le fichier bootstrap.js (pour Axios, etc.)
import '../css/app.css'; // Importe les styles CSS globaux

import React from 'react';
import { createRoot } from 'react-dom/client'; // Importe createRoot pour React 18+
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { InertiaProgress } from "@inertiajs/progress";

// Crée l'application Inertia
createInertiaApp({
    // Détermine le titre de la page basé sur le titre du composant
    title: (title) => title ? `${title} - Herby-Garage` : 'Herby-Garage',

    // Résout les composants de page.
    // Cette fonction recherche les composants React dans le dossier 'Pages'.
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),

    // Fonction appelée pour initialiser l'application React
    setup({ el, App, props }) {
        // Crée une racine React pour le rendu de l'application
        const root = createRoot(el);
        root.render(<App {...props} />); // Rend le composant principal de l'application
    },

    // Optionnel: Gère le chargement progressif des pages
    progress: {
        color: '#4B5563', // Couleur de la barre de progression
    },
});