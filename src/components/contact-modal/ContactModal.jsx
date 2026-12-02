"use client"
import { useState, useEffect, useRef } from "react"
import styles from "./ContactModal.module.css"


export default function ContactModal ({photographer, className=""}) {
 const [isOpen, setIsOpen] = useState(false);
 
 // Références pour gérer le focus
    const triggerRef = useRef(null)
    const closeRef = useRef(null)
    const modalRef = useRef(null)

    /* Gestion des touches clavier*/
    useEffect(() => {
        return isOpen
            ? (
                closeRef.current?.focus(), /*Focus sur croix de fermeture*/
                
                document.addEventListener("keydown", handleKeyDown), /*Ecoute touches clavier*/

                () => {
                    document.removeEventListener("keydown", handleKeyDown) /*Retire l'écouteur clavier et remet le focus sur l'élément qui a déclenché l'ouverture.*/
                    triggerRef.current?.focus()
                }
            )
            : undefined

        function handleKeyDown(event) {

            /* Fermer avec Échap*/
            event.key === "Escape"
                ? setIsOpen(false)
                : null

            /* Gestion du focus avec Tab.*/
            event.key === "Tab"
                ? (() => {
                    const focusableElements =
                        modalRef.current.querySelectorAll(
                            'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
                        )

                    const firstElement = focusableElements[0]
                    const lastElement = focusableElements[focusableElements.length - 1]

                    /* Maj + Tab sur le premier élément*/
                    event.shiftKey && document.activeElement === firstElement
                        ? (
                            event.preventDefault(),
                            lastElement.focus()
                        )
                        : null

                    /* Tab sur le dernier élément*/
                    !event.shiftKey && document.activeElement === lastElement
                        ? (
                            event.preventDefault(),
                            firstElement.focus()
                        )
                        : null
                })() /*"()" final=exécution immédiate*/
                : null
        }
    }, [isOpen])

 
 return (
   <>
      {/* Bouton d'ouverture */}
      <button
            ref={triggerRef}
            type="button"
            className={`${styles["bouton-contact"]} ${className}`}
            onClick={() => setIsOpen(true)}
            aria-label={`Ouvrez pour contacter ${photographer.name}`}
            aria-haspopup="dialog"
      >
            Contactez-moi
      </button>

    {/*Fermer la modale (possible avec la barre espace) - focus sur la croix de fermeture */} 
       {isOpen ? (
        <div className={styles.overlay}>
          <div  
                ref={modalRef}
                className={styles.modal}
                role="dialog"
                aria-modal="true"
                aria-labelledby="contact-title"
          >

            {/* Croix de fermeture */}
            <button
              type="button"
              className={styles.close}
              onClick={() => setIsOpen(false)}
              aria-label="Fermer le formulaire de contact"
            >
                <img className={styles["croix-blanche"]}
                    src="/images/croix-blanche.png"
                    alt=""
                />
            </button>
    
            <h2 id="contact-title" className={styles["contactez-moi"]}> Contactez-moi </h2>
            
            <div className={styles["photographer-name"]} aria-label="nom du photographe">{photographer.name}</div>
        
    <form
        method="post"
        action=""
        aria-label={`formulaire de contact de {photographer.name}`}>
          
            <label htmlFor="prénom">Prénom</label>
                <input 
                    id="prenom"
                    type="text"
                    name="Quel est votre prénom ?"
                    className={styles.prenom}
                    required
                />
            
            <label htmlFor="nom">Nom</label>
                <input
                     id="nom"
                     type="text"
                     name="Quel est votre nom ?"
                     className={styles.nom}
                     required
                />
            
            <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    name="Quel est votre e-mail ?"
                    className={styles.email}
                    required
                />
            
            <label htmlFor="message">Votre message</label>
                <textarea
                    id="message"
                    type="text"
                    name="Laissez-nous un message"
                    className={styles.message}
                    rows="5"
                    required
                />
           
            <button 
                type="submit"
                name="Envoyez le formulaire"
                className={styles.envoyer}
            >
                Envoyer
            </button>

    </form>
</div>
</div>
) : null
}
</>
);

}