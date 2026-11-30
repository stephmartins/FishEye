import styles from "./Logo.module.css"
import Link from "next/link"

export default function Logo () {
       return (
<Link
    href="/"
    className={styles.logoLink}
    aria-label="Retour à la page d'accueil"
    >
        
<img
    className={styles.logo}
    src="/images/logo.png"
    alt="Logo Fisheye"/>

</Link>
    )
}