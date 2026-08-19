import { useEffect, useState } from "react";
import "./App.css";
import { scanCats, addCat } from "./services/catService";

function App() {
  // ==========================================
  // STATE
  // ==========================================

  const [cats, setCats] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [selectedCat, setSelectedCat] = useState(null);

  const [formData, setFormData] = useState({
    Id: "",
    name: "",
    img_url: "",
    imageFile: null,
  });

  // ==========================================
  // LOAD ALL CATS FROM DYNAMODB
  // ==========================================

  useEffect(() => {
    const loadCats = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await scanCats();

        setCats(data);
      } catch (error) {
        console.error("Error loading cats:", error);
        setError("Failed to load cats.");
      } finally {
        setLoading(false);
      }
    };

    loadCats();
  }, []);

  // ==========================================
  // FORM INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // ==========================================
  // ADD CAT
  // ==========================================

  const handleAddCat = async (e) => {
    e.preventDefault();

    if (!formData.Id || !formData.name || !formData.imageFile) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      setError("");

      const newCat = {
        Id: formData.Id,
        name: formData.name,
        imageFile: formData.imageFile,
      };

      await addCat(newCat);

      // Reload cats from DynamoDB
      const updatedCats = await scanCats();

      setCats(updatedCats);

      // Reset form
      setFormData({
        Id: "",
        name: "",
        img_url: "",
        imageFile: null,
      });

      setShowAddForm(false);

      alert("Cat added successfully!");
    } catch (error) {
      console.error("Error adding cat:", error);
      setError("Failed to add cat.");
    }
  };

  // ==========================================
  // DELETE CAT
  // ==========================================

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this cat?"
    );

    if (!confirmDelete) {
      return;
    }

    // TEMPORARY
    // We will replace this with deleteCuties later.
    setCats(cats.filter((cat) => cat.Id !== id));
  };

  // ==========================================
  // START EDITING
  // ==========================================

  const handleEdit = (cat) => {
    setEditingCat(cat);

    setFormData({
      Id: cat.Id,
      name: cat.name,
      img_url: cat.img_url,
      imageFile: null,
    });

    setShowAddForm(false);
    setSelectedCat(null);
  };

  // ==========================================
  // UPDATE CAT
  // ==========================================

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.name) {
      alert("Please enter the cat's name.");
      return;
    }

    // TEMPORARY
    // We will replace this with updateCuties later.
    setCats(
      cats.map((cat) =>
        cat.Id === editingCat.Id
          ? {
              Id: editingCat.Id,
              name: formData.name,
              img_url: formData.imageFile
                ? formData.img_url
                : cat.img_url,
            }
          : cat
      )
    );

    setEditingCat(null);

    setFormData({
      Id: "",
      name: "",
      img_url: "",
      imageFile: null,
    });
  };

  // ==========================================
  // CANCEL
  // ==========================================

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingCat(null);

    setFormData({
      Id: "",
      name: "",
      img_url: "",
      imageFile: null,
    });
  };

  // ==========================================
  // SELECT IMAGE
  // ==========================================

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    setFormData((previousData) => ({
      ...previousData,
      imageFile: file,
      img_url: URL.createObjectURL(file),
    }));
  };

  // ==========================================
  // FRONTEND
  // ==========================================

  return (
    <div className="app">
      {/* HEADER */}

      <header className="header">
        <div>
          <h1>Cat Database</h1>
          <p>Manage your cats</p>
        </div>

        <button
          className="add-button"
          onClick={() => {
            setShowAddForm(true);
            setEditingCat(null);
            setSelectedCat(null);
          }}
        >
          + Add Cat
        </button>
      </header>

      {/* ADD / EDIT FORM */}

      {(showAddForm || editingCat) && (
        <div className="form-section">
          <div className="form-card">
            <div className="form-header">
              <h2>{editingCat ? "Edit Cat" : "Add New Cat"}</h2>

              <button
                className="close-button"
                onClick={handleCancel}
              >
                ×
              </button>
            </div>

            <form
              onSubmit={
                editingCat
                  ? handleUpdate
                  : handleAddCat
              }
            >
              {/* ID */}

              <div className="form-group">
                <label>Cat ID</label>

                <input
                  type="text"
                  name="Id"
                  value={formData.Id}
                  onChange={handleChange}
                  placeholder="Enter cat ID"
                  disabled={!!editingCat}
                />
              </div>

              {/* NAME */}

              <div className="form-group">
                <label>Cat Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter cat name"
                />
              </div>

              {/* IMAGE */}

              <div className="form-group">
                <label>Cat Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                {formData.img_url && (
                  <img
                    src={formData.img_url}
                    alt="Cat preview"
                    className="image-preview"
                  />
                )}
              </div>

              {/* BUTTONS */}

              <div className="form-buttons">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-button"
                >
                  {editingCat
                    ? "Update Cat"
                    : "Add Cat"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CAT DETAILS */}

      {selectedCat && (
        <div className="details-section">
          <div className="details-card">
            <button
              className="close-button"
              onClick={() => setSelectedCat(null)}
            >
              ×
            </button>

            <img
              src={selectedCat.img_url}
              alt={selectedCat.name}
              className="details-image"
            />

            <h2>{selectedCat.name}</h2>

            <p>
              <strong>ID:</strong>{" "}
              {selectedCat.Id}
            </p>

            <p>
              <strong>Name:</strong>{" "}
              {selectedCat.name}
            </p>

            <p>
              <strong>Image URL:</strong>{" "}
              {selectedCat.img_url}
            </p>
          </div>
        </div>
      )}

      {/* CAT LIST */}

      <main className="cat-container">
        {/* LOADING */}

        {loading && (
          <div className="empty-state">
            <h2>Loading cats...</h2>
          </div>
        )}

        {/* ERROR */}

        {error && !loading && (
          <div className="empty-state">
            <h2>{error}</h2>

            <p>
              Check your API connection.
            </p>
          </div>
        )}

        {/* CATS */}

        {!loading && !error && (
          <>
            <div className="section-title">
              <h2>All Cats</h2>

              <span>
                {cats.length}{" "}
                {cats.length === 1
                  ? "cat"
                  : "cats"}
              </span>
            </div>

            {/* NO CATS */}

            {cats.length === 0 ? (
              <div className="empty-state">
                <h2>No cats found</h2>

                <p>
                  Add your first cat to get started.
                </p>

                <button
                  className="add-button"
                  onClick={() =>
                    setShowAddForm(true)
                  }
                >
                  + Add Cat
                </button>
              </div>
            ) : (
              /* CAT GRID */

              <div className="cat-grid">
                {cats.map((cat) => (
                  <div
                    className="cat-card"
                    key={cat.Id}
                  >
                    <img
                      src={cat.img_url}
                      alt={cat.name}
                      className="cat-image"
                    />

                    <div className="cat-info">
                      <h3>{cat.name}</h3>

                      <p className="cat-id">
                        ID: {cat.Id}
                      </p>

                      <div className="cat-actions">
                        {/* VIEW */}

                        <button
                          className="view-button"
                          onClick={() => {
                            setSelectedCat(cat);
                            setShowAddForm(false);
                            setEditingCat(null);
                          }}
                        >
                          View
                        </button>

                        {/* EDIT */}

                        <button
                          className="edit-button"
                          onClick={() =>
                            handleEdit(cat)
                          }
                        >
                          Edit
                        </button>

                        {/* DELETE */}

                        <button
                          className="delete-button"
                          onClick={() =>
                            handleDelete(cat.Id)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;