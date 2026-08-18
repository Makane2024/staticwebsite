import { useNavigate } from "react-router-dom";
import CatForm from "../components/CatForm";
import { addCat } from "../services/catService";

function AddCat() {
  const navigate = useNavigate();

  const handleAddCat = async (cat) => {
    try {
      await addCat(cat);

      alert("Cat added successfully!");

      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container">
      <h1>Add New Cat</h1>

      <CatForm
        onSubmit={handleAddCat}
        buttonText="Add Cat"
      />
    </div>
  );
}

export default AddCat;