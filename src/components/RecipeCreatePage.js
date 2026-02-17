import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function RecipeCreatePage() {
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState({
    title: "",
    incredients: "",
    steps: "",
    cookingTime: "",
    difficultyLevel: "Medium",
    image: null,
  });
  const [creating, setCreating] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setRecipe((prev) => ({ ...prev, [id]: value }));
  };

  // Handle image input
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setRecipe((prev) => ({ ...prev, image: file }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setCreating(true);

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      formData.append("title", recipe.title);
      formData.append("incredients", recipe.incredients);
      formData.append("steps", recipe.steps);
      formData.append("cookingTime", recipe.cookingTime);
      formData.append("difficultyLevel", recipe.difficultyLevel);
      if (recipe.image) formData.append("image", recipe.image);

      const response = await fetch("http://localhost:8080/api/recipecreate", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Failed to create recipe");
      }

      const data = await response.json();
      alert("Recipe created successfully!");
      navigate(`/myrecipedetail/${data.id}`);
    } catch (err) {
      alert("Error creating recipe: " + err.message);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <div className="card shadow-lg">
          <div className="card-body">
            <h3 className="text-center mb-4">Create New Recipe</h3>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              {/* Title */}
              <div className="form-group row mb-3">
                <label htmlFor="title" className="col-sm-3 col-form-label">
                  Recipe Title
                </label>
                <div className="col-sm-9">
                  <textarea
                    className="form-control"
                    id="title"
                    rows="1"
                    value={recipe.title}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Ingredients */}
              <div className="form-group row mb-3">
                <label htmlFor="incredients" className="col-sm-3 col-form-label">
                  Ingredients
                </label>
                <div className="col-sm-9">
                  <textarea
                    className="form-control"
                    id="incredients"
                    rows="3"
                    value={recipe.incredients}
                    onChange={handleChange}
                    placeholder="Separate by commas or new lines"
                    required
                  />
                </div>
              </div>

              {/* Steps */}
              <div className="form-group row mb-3">
                <label htmlFor="steps" className="col-sm-3 col-form-label">
                  Steps
                </label>
                <div className="col-sm-9">
                  <textarea
                    className="form-control"
                    id="steps"
                    rows="4"
                    value={recipe.steps}
                    onChange={handleChange}
                    placeholder="Separate by commas or new lines"
                    required
                  />
                </div>
              </div>

              {/* Cooking Time */}
              <div className="form-group row mb-3">
                <label htmlFor="cookingTime" className="col-sm-3 col-form-label">
                  Cooking Time
                </label>
                <div className="col-sm-9">
                  <input
                    type="text"
                    className="form-control"
                    id="cookingTime"
                    value={recipe.cookingTime}
                    onChange={handleChange}
                    placeholder="e.g., 30 minutes"
                  />
                </div>
              </div>

              {/* Difficulty */}
              <div className="form-group row mb-3">
                <label htmlFor="difficultyLevel" className="col-sm-3 col-form-label">
                  Difficulty Level
                </label>
                <div className="col-sm-9">
                  <select
                    className="form-control"
                    id="difficultyLevel"
                    value={recipe.difficultyLevel}
                    onChange={handleChange}
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>

              {/* Image Upload */}
              <div className="form-group row mb-4">
                <label htmlFor="image" className="col-sm-3 col-form-label">
                  Upload Image
                </label>
                <div className="col-sm-9">
                  <input
                    type="file"
                    className="form-control-file"
                    id="image"
                    onChange={handleImageChange}
                    accept="image/*"
                  />
                  {recipe.image && (
                    <small className="text-muted d-block mt-1">
                      Selected: {recipe.image.name}
                    </small>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/myrecipe")}
                >
                  Back
                </button>
                <button type="submit" className="btn btn-success" disabled={creating}>
                  {creating ? "Creating..." : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeCreatePage;
