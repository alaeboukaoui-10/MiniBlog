import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>MiniBlog Explorer</h1>
      <p>
        Parcourez des articles, lisez leurs commentaires, découvrez leurs
        auteurs, gardez vos favoris et publiez votre propre article.
      </p>
      <p>
        <Link className="btn" to="/articles">Voir les articles</Link>{" "}
        <Link className="btn" to="/auteurs">Voir les auteurs</Link>
      </p>
    </section>
  );
}
