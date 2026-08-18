import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CatForm from "../components/CatForm";
import {
  getCat,
  updateCat,
} from "../services/catService";

function EditCat() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [cat, setCat] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCat = async () => {
      try {
        const data = await getCat(id);

        setCat(data);
      } catch (error) {
        alert(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadCat();
  }, [id]);

  const handleUpdateCat = async (updatedCat) => {
    try {
      await updateCat(id, updatedCat);

      alert("Cat updated successfully!");

      navigate(`/cats/${id}`);
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!cat) {
    return <p>Cat not found.</p>;
  }

  return (
    <div className="container">
      <h1>Edit Cat</h1>

      <CatForm
        initialData={cat}
        onSubmit={handleUpdateCat}
        buttonText="Save Changes"
      />
    </div>
  );
}

export default EditCat;