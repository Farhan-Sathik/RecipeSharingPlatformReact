import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function RecipeViewDetail() {
  const { id } = useParams(); // Get recipe ID from URL
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        console.log("Recipe Detail API Response:", data); // 🧠 See how backend sends data
        setRecipe(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetail();
  }, [id]);

  if (loading)
    return <p className="text-center mt-5">Loading recipe details...</p>;

  if (error)
    return (
      <div className="text-center mt-5">
        <p className="text-danger">{error}</p>
        <button
          onClick={() => navigate("/recipelisting")}
          className="btn btn-secondary"
        >
          ← Back
        </button>
      </div>
    );

  if (!recipe) return null;

  // ✅ Normalize ingredients and steps (works for string or array)
  const ingredientsArray = (() => {
    if (Array.isArray(recipe.ingredients)) return recipe.ingredients;
    if (typeof recipe.ingredients === "string" && recipe.ingredients.trim() !== "")
      return recipe.ingredients.split(/[,;\n]+/).map((i) => i.trim());
    return [];
  })();

  const stepsArray = (() => {
    if (Array.isArray(recipe.steps)) return recipe.steps;
    if (typeof recipe.steps === "string" && recipe.steps.trim() !== "")
      return recipe.steps.split(/[,;\n]+/).map((s) => s.trim());
    return [];
  })();

  console.log("Ingredients Parsed:", ingredientsArray);
  console.log("Steps Parsed:", stepsArray);

  return (
    <div>
      <Navbar />
      <div
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div
          className="card shadow-lg p-4"
          style={{ maxWidth: "700px", width: "100%" }}
        >
          {/* Title */}
          <h2 className="card-title text-center mb-3">{recipe.title}</h2>

          {/* Image */}
          <img
            src={`http://localhost:8080/images/${recipe.image}`}
            className="card-img-top mb-3"
            alt={recipe.title}
          />

          {/* Info */}
          <div className="d-flex justify-content-between mb-3">
            <span>
              <strong>Cooking Time:</strong> {recipe.cookingTime || "N/A"}
            </span>
            <span>
              <strong>Difficulty:</strong> {recipe.difficulty || "Medium"}
            </span>
          </div>

          {/* Ingredients */}
          <h5>Ingredients:</h5>
          {/* {ingredientsArray.length > 0 ? (
            <ul>
              {ingredientsArray.map((ing, index) => (
                <li key={index}>{ing}</li>
              ))}
            </ul>
          ) : (
            <p>No ingredients listed.</p>
          )} */}
          <p>{recipe.incredients}</p>

          {/* Steps */}
          <h5>Steps:</h5>
          {stepsArray.length > 0 ? (
            <ol>
              {stepsArray.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          ) : (
            <p>No steps listed.</p>
          )}

          {/* Back button */}
          <div className="text-center mt-3">
            <button
              onClick={() => navigate("/recipelisting")}
              className="btn btn-secondary"
            >
              ← Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeViewDetail;
