
"use client";

import { useEffect, useRef } from "react";
import styles from "./MediaLightbox.module.css";

export default function MediaLightbox({
  media,
  onClose,
  onPrevious,
  onNext,
}) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    closeButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;

      // Laisser les contrôles vidéo et les boutons
      // gérer leurs propres interactions clavier.
      if (
        target instanceof HTMLVideoElement ||
        target.closest?.(
          "button, input, select, textarea, [contenteditable='true']"
        )
      ) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious?.();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onPrevious, onNext]);

  const handleClose = () => {
    onClose?.();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby="lightbox-title"
      onClose={handleClose}
    >
      <div className={styles.content}>
        <button
          ref={closeButtonRef}
          type="button"
          className={styles.closeButton}
          onClick={() => dialogRef.current?.close()}
          aria-label="Fermer la fenêtre"
        >
          ×     
        </button>

        <button
          type="button"
          className={styles.previousButton}
          onClick={onPrevious}
          aria-label="Afficher le média précédent"
        >
          ‹
        </button>

        <button
          type="button"
          className={styles.nextButton}
          onClick={onNext}
          aria-label="Afficher le média suivant"
        >
          ›
        </button>

        <div className={styles["media-container"]}>
          {media.image ? (
            <img
              className={styles.media}
              src={`/images/assets/${media.image}`}
              alt={media.title || "Image agrandie"}
            />
          ) : (
            <video
              className={styles.media}
              src={`/images/assets/${media.video}`}
              aria-label={media.title || "Vidéo"}
              controls
              playsInline
            />
          )}

          <p id="lightbox-title" className={styles.title}>
            {media.title}
          </p>
        </div>
      </div>
    </dialog>
  );
}
