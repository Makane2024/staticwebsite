import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CatCard from "../components/CatCard";
import { getCats, deleteCat } from "../services/catService";

function Home() {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCats = async () => {
      try {
        setLoading(true);

        const data = await getCats();

        setCats(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadCats();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this cat?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteCat(id);

      setCats((currentCats) =>
        currentCats.filter((cat) => cat.id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return <p>Loading cats...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Cat Database</h1>

        <Link to="/add-cat" className="add-btn">
          + Add Cat
        </Link>
      </div>

      {cats.length === 0 ? (
        <p>No cats found in the database.</p>
      ) : (
        <div className="cat-grid">
          {cats.map((cat) => (
            <CatCard
              key={cat.id}
              cat={cat}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;