"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

function Home() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [featuredRecipes, setFeaturedRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [error, setError] = useState("");
  const [viewingRecipe, setViewingRecipe] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");

  // Load featured recipes on mount
  useEffect(() => {
    loadFeaturedRecipes();
    loadCategories();
  }, []);

  // Load featured recipes (random meals)
  const loadFeaturedRecipes = async () => {
    try {
      setLoadingFeatured(true);
      // Fetch 12 random recipes by making multiple requests
      const promises = [];
      for (let i = 0; i < 12; i++) {
        promises.push(
          fetch("https://www.themealdb.com/api/json/v1/1/random.php")
            .then(res => res.json())
        );
      }
      const results = await Promise.all(promises);
      const allMeals = results.map(result => result.meals?.[0]).filter(Boolean);
      // Remove duplicates
      const uniqueMeals = Array.from(
        new Map(allMeals.map(meal => [meal.idMeal, meal])).values()
      );
      setFeaturedRecipes(uniqueMeals.slice(0, 12));
    } catch (err) {
      console.error("Error loading featured recipes:", err);
    } finally {
      setLoadingFeatured(false);
    }
  };

  // Load categories
  const loadCategories = async () => {
    try {
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");
      const data = await res.json();
      setCategories(data.categories || []);
    } catch (err) {
      console.error("Error loading categories:", err);
    }
  };

  // Load recipes by category
  const loadRecipesByCategory = async (category) => {
    try {
      setSelectedCategory(category);
      setLoadingFeatured(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
      );
      const data = await res.json();
      if (data.meals) {
        // Fetch full details for first 12 recipes
        const mealIds = data.meals.slice(0, 12).map(meal => meal.idMeal);
        const detailPromises = mealIds.map(id =>
          fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
            .then(res => res.json())
        );
        const detailResults = await Promise.all(detailPromises);
        const meals = detailResults.map(result => result.meals?.[0]).filter(Boolean);
        setFeaturedRecipes(meals);
      }
    } catch (err) {
      console.error("Error loading recipes by category:", err);
    } finally {
      setLoadingFeatured(false);
    }
  };

  // Recipe of the Day and Top Ingredients
  const [recipeOfDay, setRecipeOfDay] = useState(null);
  const [topIngredients, setTopIngredients] = useState([]);

  useEffect(() => {
    if (featuredRecipes && featuredRecipes.length > 0) {
      setRecipeOfDay(featuredRecipes[0]);

      // compute top ingredients
      const counts = new Map();
      featuredRecipes.forEach((meal) => {
        for (let i = 1; i <= 20; i++) {
          const ing = meal[`strIngredient${i}`];
          if (ing) {
            const name = ing.trim();
            if (!name) continue;
            counts.set(name, (counts.get(name) || 0) + 1);
          }
        }
      });
      const sorted = Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 12)
        .map(([name]) => name);
      setTopIngredients(sorted);
    }
  }, [featuredRecipes]);

  const filterByIngredient = async (ingredient) => {
    try {
      setLoading(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(
          ingredient
        )}`
      );
      const data = await res.json();
      if (data.meals) {
        // fetch details for first 12
        const ids = data.meals.slice(0, 12).map((m) => m.idMeal);
        const detailPromises = ids.map((id) =>
          fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`).then((r) => r.json())
        );
        const detailResults = await Promise.all(detailPromises);
        const meals = detailResults.map((r) => r.meals?.[0]).filter(Boolean);
        setSearchResults(meals);
      } else {
        setSearchResults([]);
      }
    } catch (err) {
      console.error(err);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Search API (TheMealDB) - Same as Dashboard
  const searchAPI = async (e) => {
    if (e) e.preventDefault();

    if (!searchTerm.trim()) {
      setError("Please enter a search term");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
      );
      const data = await res.json();
      setSearchResults(data.meals || []);
      
      if (data.meals && data.meals.length === 0) {
        setError("No recipes found. Try a different search term.");
      } else {
        setError(""); // Clear error if results found
      }
    } catch (err) {
      setError("Failed to search recipes. Please try again.");
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key for search
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchAPI(e);
    }
  };

  // Add to favourites (same as Dashboard)
  const handleAddToFavourites = async (item) => {
    const token = localStorage.getItem("authToken");
    
    if (!token) {
      if (window.confirm("You need to login to add favourites. Go to login page?")) {
        router.push("/login");
      }
      return;
    }

    try {
      setError("");
      const res = await fetch("http://localhost:5000/api/favourites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify(item),
      });

      if (res.ok) {
        alert("✅ Added to favourites!");
        setViewingRecipe(null);
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data?.error || "Failed to add to favourites");
      }
    } catch (err) {
      alert("Network error. Please try again.");
    }
  };

 const [isLoggedIn, setIsLoggedIn] = useState(false);

useEffect(() => {
  const token = localStorage.getItem("authToken");
  setIsLoggedIn(!!token);
}, []);


  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Delicious Recipes 🍲</h1>
          <p>Explore thousands of recipes from around the world. Find your next favorite meal!</p>

          <form className="search-form" onSubmit={searchAPI}>
            <input
              type="text"
              placeholder="Search recipes by name or ingredient... (e.g., pasta, chicken, pizza)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <button type="submit" disabled={loading || !searchTerm.trim()}>
              {loading ? "Searching..." : "🔍 Search"}
            </button>
          </form>

          {error && (
            <div className="error-message" style={{ marginTop: "1rem", maxWidth: "600px", margin: "1rem auto 0" }}>
              ⚠️ {error}
            </div>
          )}
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-icon">🍽️</div>
            <div className="stat-number">1000+</div>
            <div className="stat-label">Recipes</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">🌍</div>
            <div className="stat-number">50+</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">👨‍🍳</div>
            <div className="stat-number">24/7</div>
            <div className="stat-label">Available</div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">❤️</div>
            <div className="stat-number">Free</div>
            <div className="stat-label">Forever</div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      {categories.length > 0 && (
        <section className="categories-section">
          <h2>Popular Categories</h2>
          <div className="categories-grid">
            {categories.slice(0, 8).map((category) => (
              <div
                key={category.idCategory}
                className="category-card"
                onClick={() => loadRecipesByCategory(category.strCategory)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={category.strCategoryThumb}
                  alt={category.strCategory}
                  className="category-image"
                />
                <h3>{category.strCategory}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

        {/* FEATURED TODAY & TOP INGREDIENTS */}
        <section className="featured-today-section">
          <div className="featured-today-grid">
            <div className="recipe-of-day card-glow">
              <h2>Recipe of the Day</h2>
              {recipeOfDay ? (
                <div>
                  <img src={recipeOfDay.strMealThumb} alt={recipeOfDay.strMeal} className="rod-image" />
                  <h3>{recipeOfDay.strMeal}</h3>
                  {recipeOfDay.strCategory && <div className="meta">{recipeOfDay.strCategory}</div>}
                  <p className="short-instructions">{(recipeOfDay.strInstructions || "").slice(0, 160)}{(recipeOfDay.strInstructions || "").length > 160 ? '...' : ''}</p>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button className="btn-primary" onClick={() => setViewingRecipe(recipeOfDay)}>View</button>
                    <button className="btn-secondary" onClick={() => handleAddToFavourites(recipeOfDay)}>❤️ Save</button>
                  </div>
                </div>
              ) : (
                <p>Loading today's pick...</p>
              )}
            </div>

            <div className="top-ingredients card">
              <h3>Top Ingredients</h3>
              <p className="muted">Tap any ingredient to see related recipes</p>
              <div className="ingredients-list">
                {topIngredients.length > 0 ? (
                  topIngredients.map((ing) => (
                    <button key={ing} className="ingredient-chip" onClick={() => filterByIngredient(ing)}>
                      {ing}
                    </button>
                  ))
                ) : (
                  <p className="muted">No ingredients available yet.</p>
                )}
              </div>
            </div>
          </div>
        </section>

      {/* SEARCH RESULTS */}
      {searchResults.length > 0 && (
        <section className="search-results-section">
          <h2>Search Results ({searchResults.length} recipes found)</h2>
          <button
            className="btn-secondary"
            onClick={() => {
              setSearchResults([]);
              setSearchTerm("");
              loadFeaturedRecipes();
            }}
            style={{ marginBottom: "2rem" }}
          >
            ← Back to Featured Recipes
          </button>
          <div className="recipes-grid">
            {searchResults.map((meal) => (
              <div className="recipe-card" key={meal.idMeal}>
                {meal.strMealThumb && (
                  <div className="card-image">
                    <img src={meal.strMealThumb} alt={meal.strMeal} />
                  </div>
                )}
                <div className="card-header">
                  <h3>{meal.strMeal}</h3>
                  {meal.strCategory && (
                    <span className="badge">{meal.strCategory}</span>
                  )}
                </div>
                <div className="card-body">
                  {meal.strArea && (
                    <p className="recipe-area">📍 {meal.strArea}</p>
                  )}
                  <div className="card-actions" style={{ flexDirection: "column" }}>
                    <button
                      className="btn-view"
                      onClick={() => setViewingRecipe(meal)}
                      style={{ width: "100%", marginBottom: "0.5rem" }}
                    >
                      View Details
                    </button>
                    <button
                      className="btn-favourite"
                      onClick={() => handleAddToFavourites(meal)}
                      style={{ width: "100%" }}
                    >
                      ❤️ Add to Favourites
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FEATURED RECIPES */}
      {/* {searchResults.length === 0 && (
        <section className="featured">
          <div className="featured-header">
            <h2>{selectedCategory ? `${selectedCategory} Recipes` : "Featured Recipes 🍴"}</h2>
            {selectedCategory && (
              <button
                className="btn-secondary"
                onClick={() => {
                  setSelectedCategory("");
                  loadFeaturedRecipes();
                }}
              >
                View All Recipes
              </button>
            )}
          </div>
          
          {loadingFeatured ? (
            <div className="loading-state">
              <p>Loading delicious recipes... 🍳</p>
            </div>
          ) : (
            <div className="recipes-grid">
              {featuredRecipes.map((meal) => (
                <div className="recipe-card" key={meal.idMeal}>
                  {meal.strMealThumb && (
                    <div className="card-image">
                      <img src={meal.strMealThumb} alt={meal.strMeal} />
                    </div>
                  )}
                  <div className="card-header">
                    <h3>{meal.strMeal}</h3>
                    {meal.strCategory && (
                      <span className="badge">{meal.strCategory}</span>
                    )}
                  </div>
                  <div className="card-body">
                    {meal.strArea && (
                      <p className="recipe-area">📍 {meal.strArea}</p>
                    )}
                    <div className="card-actions" style={{ flexDirection: "column", gap: "0.5rem" }}>
                      <button
                        className="btn-view"
                        onClick={() => setViewingRecipe(meal)}
                        style={{ width: "100%" }}
                      >
                        View Details
                      </button>
                      <button
                        className="btn-favourite"
                        onClick={() => handleAddToFavourites(meal)}
                        style={{ width: "100%" }}
                      >
                        ❤️ Add to Favourites
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )} */}

      {/* CALL TO ACTION SECTION */}
      {!isLoggedIn && (
        <section className="cta-section">
          <div className="cta-content">
            <h2>Ready to Save Your Favorite Recipes?</h2>
            <p>Create an account to save recipes, create your own, and build your personal recipe collection!</p>
            <div className="cta-buttons">
              <button className="btn-primary" onClick={() => router.push("/register")}>
                Get Started Free
              </button>
              <button className="btn-secondary" onClick={() => router.push("/login")}>
                Login
              </button>
            </div>
          </div>
        </section>
      )}

      {/* VIEW RECIPE MODAL */}
      {viewingRecipe && (
        <div className="modal-overlay" onClick={() => setViewingRecipe(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setViewingRecipe(null)}
            >
              ×
            </button>
            <h2>{viewingRecipe.strMeal}</h2>
            {viewingRecipe.strMealThumb && (
              <img
                src={viewingRecipe.strMealThumb}
                alt={viewingRecipe.strMeal}
                className="modal-image"
              />
            )}
            <div className="modal-body">
              {viewingRecipe.strCategory && (
                <p><strong>Category:</strong> {viewingRecipe.strCategory}</p>
              )}
              {viewingRecipe.strArea && (
                <p><strong>Cuisine:</strong> {viewingRecipe.strArea}</p>
              )}
              {viewingRecipe.strInstructions && (
                <div>
                  <strong>Instructions:</strong>
                  <p>{viewingRecipe.strInstructions}</p>
                </div>
              )}
              {viewingRecipe.strYoutube && (
                <p>
                  <a
                    href={viewingRecipe.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    className="youtube-link"
                  >
                    📺 Watch on YouTube
                  </a>
                </p>
              )}
            </div>
            <div className="modal-actions">
              <button
                className="btn-primary"
                onClick={() => handleAddToFavourites(viewingRecipe)}
              >
                ❤️ Add to Favourites
              </button>
              <button
                className="btn-secondary"
                onClick={() => setViewingRecipe(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
