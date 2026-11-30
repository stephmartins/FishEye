import {prisma} from "@/app/prisma-db.js";
import Logo from "@/components/logo/Logo";
import styles from "./page.module.css";
import MediasList from "@/components/medias-list/MediasList"
import ContactModal from "@/components/contact-modal/ContactModal";
import { Suspense } from "react"; 

/*Ajouté pour résoudre une erreur*/
export default function PhotographerPage({ params }) {
  return (
    <Suspense fallback={<p role="status">Chargement du photographe...</p>}>
      <PhotographerContent params={params} />
    </Suspense>
  );
}

async function PhotographerContent({params}) {

    const { slug } = await params;
    const photographers = await prisma.photographer.findMany();

    const photographer = photographers.find(
    (photographer) => photographer.name.toLowerCase().replaceAll(" ", "-") === slug
    );

    const medias = await prisma.media.findMany({
        where: { photographerId: photographer.id },
    }); /*Récupérer les médias pour mise à jour de l'affichage avec utilisation du dropdown*/
     
    /*Pour total des Likes dans rectangle en bas à droite*/
    const totalLikes = medias.reduce((total, media) => total + media.likes, 0);

    return(

<main className="photographer-page">

    <header className={styles.logo}>
        <Logo alt="Logo Fisheye - lien vers page d'accueil"/>
    </header>

    <section className={styles.banner} aria-describedby="Présentation du photographe et accès au formulaire de contact">

        <div className={styles["banner-colonne1"]}>

            <h1 className={styles.name} aria-label="nom du photographe">{photographer.name}</h1>

            <p className={styles["city-country"]} aria-label="ville et pays du photographe">{photographer.city}, {photographer.country}</p>
                    
            <p className={styles.tagline} aria-label="Activité du photographe">{photographer.tagline}</p>
       
       </div>
        
       <ContactModal photographer={photographer}/>

       <img
            className={styles.photo}
            src={`/images/assets/${photographer.portrait}`}
            alt={`Portrait de ${photographer.name}`}>
        </img>

    </section>


    <section className={styles["media-list"]} aria-describedby={`Liste des médias de ${photographer.name}`}>

        <MediasList photographer={photographer} medias={medias}/> {/*Props transmises à MediasList*/}

    </section>

<section>
    {/*Rectangle en bas à droite avec total des Likes et tarif photographe*/}
        <p className={styles["price-like"]} >

              <span aria-label={`Total des Likes du photographe ${photographer.name}`}>{totalLikes}</span>
              
              <img
              className={styles["like-icon"]}
              src="/images/like-black.png"
              alt=""
              />
        
              <span aria-label={`Tarif du photographe ${photographer.name}`} >{photographer.price}€/jour </span>
       
        </p>
        
</section>

</main>
)
}