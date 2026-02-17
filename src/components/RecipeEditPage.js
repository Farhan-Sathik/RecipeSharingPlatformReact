import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function RecipeEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState({
    title: "",
    incredients: "",
    steps: "",
    cookingTime: "",
    difficultyLevel: "",
    image: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:8080/api/recipeedit/${id}`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) {
          const msg = await response.text();
          throw new Error(msg || "Failed to fetch recipe");
        }
        const data = await response.json();
        setRecipe(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setRecipe(prev => ({ ...prev, [id]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setRecipe(prev => ({ ...prev, image: file.name }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setUpdating(true);
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:8080/api/recipeedit/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(recipe),
      });
      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Failed to update recipe");
      }
      alert("Recipe updated successfully!");
      navigate("/myrecipe");
    } catch (err) {
      alert("Error updating recipe: " + err.message);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading recipe...</p>;
  if (error)
    return (
      <div className="text-center mt-5">
        <p className="text-danger">{error}</p>
        <button onClick={() => navigate("/myrecipe")} className="btn btn-secondary">Back</button>
      </div>
    );

  return (
    <div>
      <Navbar />
      <div className="container mt-5">
        <div className="card shadow-lg">
          <div className="card-body">
            <h3 className="text-center mb-4">Edit Recipe</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group row mb-3">
                <label htmlFor="title" className="col-sm-3 col-form-label">Recipe Title</label>
                <div className="col-sm-9">
                  <textarea className="form-control" id="title" rows="1" value={recipe.title} onChange={handleChange}/>
                </div>
              </div>
              <div className="form-group row mb-3">
                <label htmlFor="incredients" className="col-sm-3 col-form-label">Ingredients</label>
                <div className="col-sm-9">
                  <textarea className="form-control" id="incredients" rows="3" value={recipe.incredients} onChange={handleChange}/>
                </div>
              </div>
              <div className="form-group row mb-3">
                <label htmlFor="steps" className="col-sm-3 col-form-label">Steps</label>
                <div className="col-sm-9">
                  <textarea className="form-control" id="steps" rows="4" value={recipe.steps} onChange={handleChange}/>
                </div>
              </div>
              <div className="form-group row mb-3">
                <label htmlFor="cookingTime" className="col-sm-3 col-form-label">Cooking Time</label>
                <div className="col-sm-9">
                  <input type="text" className="form-control" id="cookingTime" value={recipe.cookingTime} onChange={handleChange}/>
                </div>
              </div>
              <div className="form-group row mb-3">
                <label htmlFor="difficultyLevel" className="col-sm-3 col-form-label">Difficulty Level</label>
                <div className="col-sm-9">
                  <select className="form-control" id="difficultyLevel" value={recipe.difficultyLevel} onChange={handleChange}>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>
              <div className="form-group row mb-4">
                <label htmlFor="image" className="col-sm-3 col-form-label">Upload Image</label>
                <div className="col-sm-9">
                  <input type="file" className="form-control-file" id="image" onChange={handleImageChange}/>
                  {recipe.image && <small className="text-muted d-block mt-1">Current image: {recipe.image}</small>}
                </div>
              </div>
              <div className="d-flex justify-content-between">
                <button type="button" className="btn btn-secondary" onClick={() => navigate("/myrecipe")}>Back</button>
                <button type="submit" className="btn btn-warning" disabled={updating}>{updating ? "Updating..." : "Update"}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeEditPage;
