"use client";

import { useRef, useState } from "react";
import styles from "./Dropdown.module.css";

export default function Dropdown({ selected, onSelect }) {
  const options = ["Popularité", "Date", "Titre"];
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null); /*Gestion du focus*/
  const optionsRef = useRef([]); /*Pour permettre la gestion au clavier entre les options*/

  const closeDropdown = () => {
  setIsOpen(false);
  triggerRef.current?.focus(); /*redonne le focus au bouton après la fermeture du menu*/
};

  /*Le menu déroulant se ferme si une option est sélectionnée*/
  const handleBlur = (event) => {
  !event.currentTarget.contains(event.relatedTarget)
    ? setIsOpen(false)
    : undefined;
};

  /*Pour contrôle au clavier*/
  const handleKeyDown = (event) => {
  event.key === "Escape" && isOpen
    ? closeDropdown() /*Si la touche echap est pressée et que le menu est ouvert, cela referme le menu*/
    : event.key === "ArrowDown" && isOpen
      ? (event.preventDefault(), optionsRef.current[0]?.focus()) /*Empêche le défilement et donne le focus au 1er bouton de la liste des options*/
      : event.key === "ArrowUp" && isOpen
        ? (
            event.preventDefault(),
            optionsRef.current[optionsRef.current.length - 1]?.focus() /*Focus sur l'option précédente*/
          )
        : undefined;
};

  
  return (
    <div
      className={styles["dropdown-banner"]}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <span id="filter-label" className={styles["dropdown-label"]}>
        Trier par :
      </span>

      <div className={styles["dropdown-control"]}>
        <button
          ref={triggerRef} /*Permet de rendre le focus au bouton après fermeture du menu (closeDropdown)*/
          type="button"
          className={styles["dropdown-button"]}
          aria-labelledby="filter-label filter-value"
          aria-expanded={isOpen}
          aria-controls="filter-options"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span id="filter-value">{selected}</span>
          <img
            className={styles.fleche}
            src={isOpen ? "/images/vector-haut.png" : "/images/vector-bas.png"}
            alt=""
          />
        </button>

        <div
          id="filter-options"
          className={styles["dropdown-list"]}
          role="group" /*Groupe d'options*/
          aria-label="Critères de tri disponibles"
          hidden={!isOpen} /*Masque les options déroulantes lorsque le menu est fermé*/
        >
          {options
  .filter((option) => option !== selected)
  .map((option, index) => (
    <button
      key={option}
      ref={(element) => {
        optionsRef.current[index] = element;
      }}
      type="button"
      className={styles["dropdown-option"]}
      onClick={() => {
        onSelect(option);
        closeDropdown(); /*Ferme le menu si une option est sélectionnée*/
      }}
      onKeyDown={(event) => {
        const currentIndex = optionsRef.current.indexOf(event.currentTarget);

        event.key === "ArrowDown"
          ? (
              event.preventDefault(),
              optionsRef.current[
                (currentIndex + 1) % optionsRef.current.length /*Modulo : le résultat revient à 0 quand on arrive à la dernière option*/
              ]?.focus()
            )
          : event.key === "ArrowUp"
            ? (
                event.preventDefault(),
                optionsRef.current[
                  (currentIndex - 1 + optionsRef.current.length) %
                    optionsRef.current.length
                ]?.focus()
              )
            : undefined;
      }}
    >
      {option}
    </button>
  ))}
        </div>
      </div>
    </div>
  );
}