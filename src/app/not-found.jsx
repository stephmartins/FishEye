import NotFound from "@/components/not-found/not-found";

export default function NotFoundPage() {
  return (
    <NotFound
      title="Page introuvable"
      message="Erreur 404 - La page que vous recherchez n'existe pas."
     />
  );
}