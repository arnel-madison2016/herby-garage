import React from 'react';
import { Head, usePage } from '@inertiajs/react';

export default function HomePage() {

    return (
        <div>
            <Head title="Accueil" />
            <h1>Bienvenue sur mon application Laravel avec React !</h1>
            <p>Ceci est un test Inertia.</p>
        </div>
    );
}