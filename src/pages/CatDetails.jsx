import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCat } from "../services/catService";

function CatDetails() {
  const { id } = useParams();

  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCat = async () => {
      try {
        const data = await getCat(id);

        setCat(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadCat();
  }, [id]);

  if (loading) {
    return <p>Loading cat...</p>;
  }

  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!cat) {
    return <p>Cat not found.</p>;
  }

  return (
    <div className="container">
      <h1>{cat.name}</h1>

      <div className="cat-details">
        <p>
          <strong>ID:</strong> {cat.id}
        </p>

        <p>
          <strong>Breed:</strong> {cat.breed}
        </p>

        <p>
          <strong>Age:</strong> {cat.age}
        </p>

        <p>
          <strong>Color:</strong> {cat.color}
        </p>

        <p>
          <strong>Gender:</strong> {cat.gender}
        </p>

        <p>
          <strong>Description:</strong> {cat.description}
        </p>
      </div>

      <div className="cat-actions">
        <Link to={`/cats/${cat.id}/edit`} className="btn">
          Edit Cat
        </Link>

        <Link to="/" className="btn">
          Back to Cats
        </Link>
      </div>
    </div>
  );
}

export default CatDetails;