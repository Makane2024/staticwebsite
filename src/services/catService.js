const API_URL = "https://ppybq47ivf.execute-api.us-east-1.amazonaws.com/dev";

// GET ALL CATS
export const getCats = async () => {
    const response = await fetch(
        `${API_URL}/scanCuties`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch cats");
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
    const response = await fetch(
        `${API_URL}/createCuties`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(cat),
        }
    );

    if (!response.ok) {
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
};