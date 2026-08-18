import { useState } from "react";
import "./App.css";

const initialCats = [
  {
    Id: "1",
    name: "Cuties",
    img_url:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9141qU1gfyq6A5EiMnsAMO5gQVjtWqS3yaUby1g7rmxnprmA7zvgw2HI&s=10",
  },
  {
    Id: "2",
    name: "Milo",
    img_url:
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131",
  },
  {
    Id: "3",
    name: "Luna",
    img_url:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006",
  },
];

function App() {
  const [cats, setCats] = useState(initialCats);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [selectedCat, setSelectedCat] = useState(null);

  const [formData, setFormData] = useState({
    Id: "",
    name: "",
    img_url: "",
    imageFile:null,
  });

  // -----------------------------
  // FORM INPUT
  // -----------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // -----------------------------
  // ADD CAT
  // -----------------------------

  const handleAddCat = (e) => {
  e.preventDefault();

  if (!formData.Id || !formData.name || !formData.imageFile) {
    alert("Please fill in all fields.");
    return;
  }

  const newCat = {
    Id: formData.Id,
    name: formData.name,
    img_url: formData.img_url,
  };

  setCats([...cats, newCat]);

  setFormData({
    Id: "",
    name: "",
    img_url: "",
    imageFile: null,
  });

  setShowAddForm(false);
};

  // -----------------------------
  // DELETE CAT
  // -----------------------------

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this cat?"
    );

    if (!confirmDelete) {
      return;
    }

    setCats(cats.filter((cat) => cat.Id !== id));
  };

  // -----------------------------
  // START EDITING
  // -----------------------------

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

  // -----------------------------
  // UPDATE CAT
  // -----------------------------

  const handleUpdate = (e) => {
  e.preventDefault();

  if (!formData.name) {
    alert("Please enter the cat's name.");
    return;
  }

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

  // -----------------------------
  // CANCEL
  // -----------------------------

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
              onSubmit={editingCat ? handleUpdate : handleAddCat}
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

              {/* IMAGE URL */}

              <div className="form-group">
  <label>Cat Image</label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files[0];

      if (file) {
        setFormData((previousData) => ({
          ...previousData,
          imageFile: file,
          img_url: URL.createObjectURL(file),
        }));
      }
    }}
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
                  {editingCat ? "Update Cat" : "Add Cat"}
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
              <strong>ID:</strong> {selectedCat.Id}
            </p>

            <p>
              <strong>Name:</strong> {selectedCat.name}
            </p>

            <p>
              <strong>Image URL:</strong> {selectedCat.img_url}
            </p>

          </div>

        </div>
      )}

      {/* CAT LIST */}

      <main className="cat-container">

        <div className="section-title">
          <h2>All Cats</h2>

          <span>
            {cats.length} {cats.length === 1 ? "cat" : "cats"}
          </span>
        </div>

        {cats.length === 0 ? (

          <div className="empty-state">

            <h2>No cats found</h2>

            <p>
              Add your first cat to get started.
            </p>

            <button
              className="add-button"
              onClick={() => setShowAddForm(true)}
            >
              + Add Cat
            </button>

          </div>

        ) : (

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

                    <button
                      className="edit-button"
                      onClick={() => {
                        handleEdit(cat);
                        setSelectedCat(null);
                        setShowAddForm(false);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(cat.Id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default App;