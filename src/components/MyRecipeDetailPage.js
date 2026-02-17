import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function MyRecipeDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchRecipeDetail = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `http://localhost:8080/api/recipedetailview/${id}`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          const msg = await response.text();
          throw new Error(msg || "Failed to fetch recipe details");
        }

        const data = await response.json();
        setRecipe(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetail();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      setDeleting(true);
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:8080/api/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        const msg = await response.text();
        throw new Error(msg || "Failed to delete recipe");
      }

      alert("Recipe deleted successfully!");
      navigate("/myrecipe");
    } catch (err) {
      alert("Error deleting recipe: " + err.message);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading recipe details...</p>;
  if (error)
    return (
      <div className="text-center mt-5">
        <p className="text-danger">{error}</p>
        <button onClick={() => navigate("/myrecipe")} className="btn btn-secondary">
          Back
        </button>
      </div>
    );

  if (!recipe) return null;

  const ingredientsArray = typeof recipe.incredients === "string"
    ? recipe.incredients.split(/[,;\n]+/).map(i => i.trim())
    : recipe.incredients || [];

  const stepsArray = typeof recipe.steps === "string"
    ? recipe.steps.split(/[,;\n]+/).map(s => s.trim())
    : recipe.steps || [];

  return (
    <div>
      <Navbar />
      <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
        <div className="card shadow-lg p-4" style={{ maxWidth: "750px", width: "100%", borderRadius: "12px" }}>
          <h2 className="text-center mb-3">{recipe.title}</h2>

          <div className="text-center mb-4">
            <img
              src={`http://localhost:8080/images/${recipe.image}`}
              className="img-fluid rounded"
              alt={recipe.title}
              style={{ maxHeight: "320px", width: "100%", objectFit: "cover", borderRadius: "10px" }}
            />
          </div>

          <div className="d-flex justify-content-between mb-3">
            <span><strong>Cooking Time:</strong> {recipe.cookingTime || "N/A"}</span>
            <span><strong>Difficulty:</strong> {recipe.difficultyLevel || "Medium"}</span>
          </div>

          <h5>Ingredients:</h5>
          {ingredientsArray.length > 0 ? (
            <ul>{ingredientsArray.map((ing, idx) => <li key={idx}>{ing}</li>)}</ul>
          ) : <p>No ingredients listed.</p>}

          <h5>Steps:</h5>
          {stepsArray.length > 0 ? (
            <ol>{stepsArray.map((step, idx) => <li key={idx}>{step}</li>)}</ol>
          ) : <p>No steps listed.</p>}

          <p><strong>Total Views:</strong> {recipe.count || 0}</p>

          <div className="text-center mt-4 d-flex justify-content-center" style={{ gap: "20px", flexWrap: "wrap" }}>
            <button onClick={() => navigate("/myrecipe")} className="btn btn-secondary px-4">Back</button>
            <button onClick={() => navigate(`/recipeedit/${id}`)} className="btn btn-warning px-4">Edit</button>
            <button onClick={handleDelete} className="btn btn-danger px-4" disabled={deleting}>
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyRecipeDetailPage;
