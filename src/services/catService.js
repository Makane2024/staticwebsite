const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

// Helper function to convert a File/Blob object into a Base64 string
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      // Remove data URL prefix (e.g. "data:image/jpeg;base64,") before sending
      const base64String = reader.result.split(",")[1];
      resolve(base64String);
    };
    reader.onerror = (error) => reject(error);
  });
};

// GET ALL CATS
export const scanCats = async () => {
  const response = await fetch(`${API_URL}/scanCuties`, {
    method: "GET",
    headers: {
      "x-api-key": API_KEY,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("API error:", response.status, errorText);
    throw new Error(`Failed to fetch cats: ${response.status}`);
  }

  return await response.json();
};

// GET ONE CAT
export const getCat = async (id) => {
  const response = await fetch(
    `${API_URL}/getCuties?Id=${encodeURIComponent(id)}`,
    {
      method: "GET",
      headers: {
        "x-api-key": API_KEY,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch cat");
  }

  return await response.json();
};

// CREATE CAT
export const addCat = async (cat) => {
  // Convert the file to a base64 string if a File object is passed
  let base64Image = "";
  if (cat.imageFile) {
    base64Image = await fileToBase64(cat.imageFile);
  } else if (typeof cat.image === "string") {
    base64Image = cat.image.includes(",") ? cat.image.split(",")[1] : cat.image;
  }

  const response = await fetch(`${API_URL}/createCuties`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      Id: cat.Id,
      name: cat.name,
      image: base64Image,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Create cat error:", response.status, errorText);
    throw new Error("Failed to create cat");
  }

  return await response.json();
};

// UPDATE CAT
export const updateCat = async (id, cat) => {
  const response = await fetch(`${API_URL}/updateCuties`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      Id: id,
      name: cat.name,
      img_url: cat.img_url,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update cat");
  }

  return await response.json();
};

// DELETE CAT
export const deleteCat = async (id) => {
  const response = await fetch(`${API_URL}/deleteCuties`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
    },
    body: JSON.stringify({
      Id: id,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to delete cat");
  }

  return await response.json();
};
/*const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;


// GET ALL CATS
export const scanCats = async () => {
  const response = await fetch(`${API_URL}/scanCuties`, {
    method: "GET",
    headers: {
      "x-api-key": API_KEY,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();

    console.error("API error:", response.status, errorText);

    throw new Error(
      `Failed to fetch cats: ${response.status}`
    );
  }

  return await response.json();
};


// GET ONE CAT
export const getCat = async (id) => {
    const response = await fetch(
        `${API_URL}/getCuties?Id=${encodeURIComponent(id)}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch cat");
    }

    return await response.json();
};



// CREATE CAT
export const addCat = async (cat) => {
  const formData = new FormData();

  formData.append("Id", cat.Id);
  formData.append("name", cat.name);
  formData.append("image", cat.imageFile);

  const response = await fetch(
    `${API_URL}/createCuties`,
    {
      method: "POST",
      headers: {
        "x-api-key": API_KEY,
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    console.error("Create cat error:", response.status, errorText);

    throw new Error("Failed to create cat");
  }

  return await response.json();
};


// UPDATE CAT
export const updateCat = async (id, cat) => {
    const response = await fetch(
        `${API_URL}/updateCuties`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                Id: id,
                name: cat.name,
                img_url: cat.img_url,
            }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to update cat");
    }

    return await response.json();
};


// DELETE CAT
export const deleteCat = async (id) => {
    const response = await fetch(
        `${API_URL}/deleteCuties`,
        {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                Id: id,
            }),
        }
    );

    if (!response.ok) {
        throw new Error("Failed to delete cat");
    }

    return await response.json();
};*/