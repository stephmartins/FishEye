import { Suspense } from "react";/*Ajouté pour résoudre une erreur*/
import PhotographersList from "../components/photographers-list/PhotographersList";
import Logo from "../components/logo/Logo.jsx"


export default function Home() {
  return (
    <main>

      <header>
          <Logo/>
          <h1 aria-label="Voici la liste de nos photographes"> Nos photographes </h1>
      </header>

      <section aria-label="Liste des photographes">

          <Suspense fallback={<p>Chargement des photographes...</p>}>

            <PhotographersList/>

          </Suspense>
          
      </section>

    </main>
  );
}

