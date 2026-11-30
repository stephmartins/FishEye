"use client"
import { useState } from "react";
import styles from "./Like.module.css"


/* Bouton like */
export default function Like({ likes = 0 }) {

  const [count, setCount] = useState(likes);
  
  return (
    <div className={styles.like}>

        <span className={styles.count}>{count}</span>

        <button
          type="button"
          className={styles["like-button"]}
          onClick={() => setCount((prevCount) => prevCount +1)}
          aria-label="Aimer ce média"
        >
        
        <img
          className={styles["like-icon"]}
          src="/images/like.png"
          alt=""
          />

        </button>

    </div>
  );
}