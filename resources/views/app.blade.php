<!DOCTYPE html>

<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <!-- --- TRÈS IMPORTANT : BALISE META POUR LE JETON CSRF --- -->
        <meta name="csrf-token" content="{{ csrf_token() }}">

        <title inertia>{{ config('app.name', 'Herby-Garage') }}</title>

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
    
        <!-- Ceci ajoute toutes les routes Laravel au JS -->
        @routes

        <!-- Scripts Vite -->
        {{-- @viteReactRefresh est nécessaire pour le Hot Module Replacement (HMR) en développement --}}
        @viteReactRefresh

        {{-- @vite inclut vos assets JS et CSS compilés --}}
        @vite('resources/js/app.jsx')

        {{-- @inertiaHead injecte les balises nécessaires pour Inertia (ex: props de la page initiale) --}}
        @inertiaHead
    </head>

    <body class="font-sans antialiased">
        {{-- @inertia est l'endroit où votre application React sera montée.
             Il génère un div avec les données de la page Inertia. --}}
        @inertia
    </body>
</html>