import { useState, useMemo } from "react";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";
import PostCard from "../components/PostCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PostsList() {
  const [search, setSearch] = useState("");
  const { data: posts, loading, error } = useFetch(API_URL + "/posts");

  const filtered = useMemo(
    () =>
      (posts ?? []).filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      ),
    [posts, search]
  );

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>Articles</h1>
      <input
        type="search"
        placeholder="Rechercher un article..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>{filtered.length} article(s) trouvé(s)</p>
      <div className="grid">
        {filtered.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </section>
  );
}