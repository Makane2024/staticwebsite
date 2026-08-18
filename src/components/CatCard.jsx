import { Link } from "react-router-dom";

function CatCard({ cat, onDelete }) {
  return (
    <div className="cat-card">
      <h2>{cat.name}</h2>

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

      <div className="cat-actions">
        <Link to={`/cats/${cat.id}`} className="btn">
          View
        </Link>

        <Link to={`/cats/${cat.id}/edit`} className="btn">
          Edit
        </Link>

        <button
          className="btn delete-btn"
          onClick={() => onDelete(cat.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default CatCard;