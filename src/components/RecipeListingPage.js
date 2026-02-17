import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import SearchBar from "./SearchBar";

function RecipeListingPage() {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const fetchRecipes = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          if (isMounted) {
            setError("Token not found. Please login.");
            setLoading(false);
          }
          return;
        }

        const response = await fetch("http://localhost:8080/api/recipelisting", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {

          const msg = await response.text();
          throw new Error(msg || "Failed to fetch recipes");
        }

        const data = await response.json();
                  console.log("Response not ok:", data);

        if (isMounted) {
          setRecipes(data);
          setFilteredRecipes(data);
          setError("");
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRecipes();

    return () => {
      isMounted = false;
    };
  }, []);

  // 🔍 Handle search
  const handleSearch = (query) => {
    if (query === "") {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter((r) =>
        r.title.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredRecipes(filtered);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading recipes...</p>;

  if (error)
    return (
      <div className="text-center mt-5">
        <p className="text-danger">{error}</p>
        <button
          onClick={() => navigate("/login")}
          className="btn btn-warning"
        >
          Go to Login
        </button>
      </div>
    );

  return (
    <div>
      <Navbar />
      <SearchBar onSearch={handleSearch} />

      <div className="container mt-5">
        <div className="row">
          {filteredRecipes.length === 0 ? (
            <p className="text-center w-100">No recipes found.</p>
          ) : (
            filteredRecipes.map((recipe) => (
              <div key={recipe.id} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm">
                  <img
                    src={`http://localhost:8080/images/${recipe.image}`}
                    className="card-img-top"
                    alt={recipe.title}
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{recipe.title}</h5>
                    <p className="card-text">
                      Created by: {recipe.createdBy || "Unknown"}
                    </p>
                    <p className="card-text">
                      <strong>Views:</strong> {recipe.count || 0}
                    </p>
                    <button
                      className="btn btn-warning w-100"
                      onClick={() => navigate(`/recipedetailview/${recipe.id}`)}
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeListingPage;
