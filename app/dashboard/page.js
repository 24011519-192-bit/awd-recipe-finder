"use client";

import React, { useEffect, useState } from "react";
import "../globals.css";

export default function Dashboard() {
  // Demo-first dashboard: no login required. Uses localStorage to persist demo recipes/favourites.
  const [activeTab, setActiveTab] = useState("recipes"); // recipes, api, favourites
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [favourites, setFavourites] = useState([]);
  const [apiResults, setApiResults] = useState([]);
  const [newRecipe, setNewRecipe] = useState({ title: "", description: "", ingredients: "" });
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [viewingRecipe, setViewingRecipe] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  // Load demo data from localStorage on mount
  useEffect(() => {
    try {
      const rs = JSON.parse(localStorage.getItem("demo_recipes") || "[]");
      const fs = JSON.parse(localStorage.getItem("demo_favourites") || "[]");
      setRecipes(rs);
      setFavourites(fs);
    } catch (err) {
      setRecipes([]);
      setFavourites([]);
    }
  }, []);

  // -----------------------------------
  // FETCH USER RECIPES
  // -----------------------------------
  // For demo: recipes persist in localStorage under `demo_recipes`
  const saveRecipes = (list) => {
    setRecipes(list);
    try { localStorage.setItem("demo_recipes", JSON.stringify(list)); } catch(e){}
  };

  // -----------------------------------
  // FETCH FAVOURITES
  // -----------------------------------
  const saveFavourites = (list) => {
    setFavourites(list);
    try { localStorage.setItem("demo_favourites", JSON.stringify(list)); } catch(e){}
  };

  useEffect(() => {
    // keep localStorage in sync when recipes/favourites change
    try { localStorage.setItem("demo_recipes", JSON.stringify(recipes)); } catch(e){}
    try { localStorage.setItem("demo_favourites", JSON.stringify(favourites)); } catch(e){}
  }, [recipes, favourites]);

  // -----------------------------------
  // CREATE RECIPE
  // -----------------------------------
  // CREATE recipe locally (demo)
  const handleCreate = async () => {
    if (!newRecipe.title || !newRecipe.description) {
      setError("Please fill in title and description");
      return;
    }
    const item = {
      _id: Date.now().toString(),
      title: newRecipe.title.trim(),
      description: newRecipe.description.trim(),
      ingredients: newRecipe.ingredients?.trim() || "",
    };
    saveRecipes([item, ...recipes]);
    setNewRecipe({ title: "", description: "", ingredients: "" });
    setShowCreateForm(false);
    setSuccess("Recipe created (demo)");
    setTimeout(() => setSuccess(""), 2000);
  };

  // -----------------------------------
  // UPDATE RECIPE
  // -----------------------------------
  const handleUpdate = async () => {
    if (!editingRecipe || !editingRecipe._id) return setError("Invalid recipe");
    saveRecipes(recipes.map(r => (r._id === editingRecipe._id ? editingRecipe : r)));
    setEditingRecipe(null);
    setSuccess("Recipe updated (demo)");
    setTimeout(() => setSuccess(""), 2000);
  };

  // -----------------------------------
  // DELETE RECIPE
  // -----------------------------------
  const handleDelete = (id) => {
    if (!id) return setError("Invalid recipe ID");
    if (!window.confirm("Delete this recipe?")) return;
    saveRecipes(recipes.filter(r => r._id !== id));
    setSuccess("Recipe deleted (demo)");
    setTimeout(() => setSuccess(""), 2000);
  };

  // -----------------------------------
  // SEARCH FROM API (TheMealDB)
  // -----------------------------------
  const searchAPI = async () => {
    if (!search.trim()) {
      setError("Please enter a search term");
      return;
    }

    try {
      setError("");
      setLoading(true);
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const data = await res.json();
      setApiResults(data.meals || []);
      if (data.meals && data.meals.length === 0) {
        setError("No recipes found. Try a different search term.");
      }
    } catch (err) {
      setError("Failed to search recipes. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key for search
  const handleSearchKeyPress = (e) => {
    if (e.key === "Enter") {
      searchAPI();
    }
  };

  // -----------------------------------
  // ADD TO FAVOURITES
  // -----------------------------------
  const addFavourite = (item) => {
    const id = item.idMeal || item._id || Date.now().toString();
    if (favourites.some(f => (f.idMeal || f._id) === id)) return;
    const toAdd = { ...item, _id: item._id || id };
    saveFavourites([toAdd, ...favourites]);
    setSuccess("Added to favourites (demo)");
    setTimeout(() => setSuccess(""), 2000);
  };

  // -----------------------------------
  // DELETE FROM FAVOURITES
  // -----------------------------------
  const deleteFavourite = (id) => {
    if (!window.confirm("Remove from favourites?")) return;
    saveFavourites(favourites.filter(f => (f._id || f.idMeal) !== id));
    setSuccess("Removed from favourites (demo)");
    setTimeout(() => setSuccess(""), 2000);
  };

  // -----------------------------------
  // LOGOUT
  // -----------------------------------
  const handleLogout = () => {
    // In demo, clear demo data
    localStorage.removeItem("authToken");
    localStorage.removeItem("authUser");
    localStorage.removeItem("demo_recipes");
    localStorage.removeItem("demo_favourites");
    setRecipes([]);
    setFavourites([]);
    window.dispatchEvent(new Event("authChange"));
    setSuccess("Demo data cleared");
    setTimeout(() => setSuccess(""), 2000);
  };

  // Check if item is already in favourites
  const isFavourite = (item) => {
    if (!item.idMeal && !item._id) return false;
    return favourites.some(
      (f) => f.idMeal === item.idMeal || (f._id === item._id && item._id)
    );
  };

  return (
    <div className="dashboard-container">
        {/* WELCOME HEADER */}
        <div className="dashboard-welcome">
          <div className="welcome-content">
            <h1>🍽 Welcome Back, Chef!</h1>
            <p>Manage your recipes, explore new dishes, and save your favourites</p>
          </div>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>

        {/* ALERTS */}
        {error && (
          <div className="alert alert-error" onClick={() => setError("")}>
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success" onClick={() => setSuccess("")}>
            ✅ {success}
          </div>
        )}

        {/* TABS */}
        <div className="dashboard-tabs">
          <button
            className={`tab-btn ${activeTab === "recipes" ? "active" : ""}`}
            onClick={() => setActiveTab("recipes")}
          >
            📝 My Recipes ({recipes.length})
          </button>
          <button
            className={`tab-btn ${activeTab === "api" ? "active" : ""}`}
            onClick={() => setActiveTab("api")}
          >
            🌍 Search API
          </button>
          <button
            className={`tab-btn ${activeTab === "favourites" ? "active" : ""}`}
            onClick={() => setActiveTab("favourites")}
          >
            ❤️ Favourites ({favourites.length})
          </button>
        </div>

        {/* RECIPES TAB */}
        {activeTab === "recipes" && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Your Recipes</h2>
              <button
                className="btn-primary"
                onClick={() => setShowCreateForm(!showCreateForm)}
              >
                {showCreateForm ? "Cancel" : "+ Create New Recipe"}
              </button>
            </div>

            {/* CREATE RECIPE FORM */}
            {showCreateForm && (
              <div className="create-recipe-form">
                <h3>Create New Recipe</h3>
                <input
                  type="text"
                  placeholder="Recipe Title *"
                  value={newRecipe.title}
                  onChange={(e) =>
                    setNewRecipe({ ...newRecipe, title: e.target.value })
                  }
                />
                <textarea
                  placeholder="Description *"
                  rows="4"
                  value={newRecipe.description}
                  onChange={(e) =>
                    setNewRecipe({ ...newRecipe, description: e.target.value })
                  }
                />
                <textarea
                  placeholder="Ingredients (optional)"
                  rows="3"
                  value={newRecipe.ingredients}
                  onChange={(e) =>
                    setNewRecipe({ ...newRecipe, ingredients: e.target.value })
                  }
                />
                <button
                  onClick={handleCreate}
                  className="btn-primary"
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Recipe"}
                </button>
              </div>
            )}

            {/* RECIPES GRID */}
            <div className="recipes-grid">
              {recipes.length === 0 ? (
                <div className="empty-state">
                  <p>📝 No recipes yet. Create your first recipe!</p>
                </div>
              ) : (
                recipes.map((r) => (
                  <div className="recipe-card" key={r._id}>
                    <div className="card-header">
                      <h3>{r.title}</h3>
                    </div>
                    <div className="card-body">
                      <p>{r.description}</p>
                      {r.ingredients && (
                        <div className="ingredients">
                          <strong>Ingredients:</strong>
                          <p>{r.ingredients}</p>
                        </div>
                      )}
                    </div>
                    <div className="card-actions">
                      <button
                        className="btn-view"
                        onClick={() => setViewingRecipe(r)}
                      >
                        View
                      </button>
                      <button
                        className="btn-edit"
                        onClick={() => setEditingRecipe({ ...r })}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(r._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* API SEARCH TAB */}
        {activeTab === "api" && (
          <div className="tab-content">
            <div className="search-section">
              <h2>Search Recipes from TheMealDB</h2>
              <div className="search-bar">
                <input
                  type="text"
                  placeholder="Search for recipes... (e.g., pasta, chicken, pizza)"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyPress={handleSearchKeyPress}
                />
                <button
                  onClick={searchAPI}
                  className="btn-primary"
                  disabled={loading || !search.trim()}
                >
                  {loading ? "Searching..." : "🔍 Search"}
                </button>
              </div>
            </div>

            <div className="recipes-grid">
              {apiResults.length === 0 ? (
                <div className="empty-state">
                  <p>🔍 Search for recipes to get started!</p>
                </div>
              ) : (
                apiResults.map((meal) => (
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
                      <button
                        className={`btn-favourite ${isFavourite(meal) ? "active" : ""}`}
                        onClick={() => addFavourite(meal)}
                        disabled={isFavourite(meal)}
                      >
                        {isFavourite(meal) ? "✓ Added" : "❤️ Add to Favourites"}
                      </button>
                      <button
                        className="btn-view"
                        onClick={() => setViewingRecipe(meal)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* FAVOURITES TAB */}
        {activeTab === "favourites" && (
          <div className="tab-content">
            <h2>Your Favourite Recipes</h2>
            <div className="recipes-grid">
              {favourites.length === 0 ? (
                <div className="empty-state">
                  <p>❤️ No favourites yet. Add some recipes from API search!</p>
                </div>
              ) : (
                favourites.map((f) => (
                  <div className="recipe-card" key={f._id}>
                    {f.strMealThumb && (
                      <div className="card-image">
                        <img src={f.strMealThumb} alt={f.strMeal || f.title} />
                      </div>
                    )}
                    <div className="card-header">
                      <h3>{f.strMeal || f.title}</h3>
                      {f.strCategory && (
                        <span className="badge">{f.strCategory}</span>
                      )}
                    </div>
                    <div className="card-body">
                      {f.strArea && <p className="recipe-area">📍 {f.strArea}</p>}
                      <div className="card-actions">
                        <button
                          className="btn-view"
                          onClick={() => setViewingRecipe(f)}
                        >
                          View Details
                        </button>
                        <button
                          className="btn-delete"
                          onClick={() => deleteFavourite(f._id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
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
              <h2>{viewingRecipe.strMeal || viewingRecipe.title}</h2>
              {viewingRecipe.strMealThumb && (
                <img
                  src={viewingRecipe.strMealThumb}
                  alt={viewingRecipe.strMeal || viewingRecipe.title}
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
                {viewingRecipe.description && (
                  <div>
                    <strong>Description:</strong>
                    <p>{viewingRecipe.description}</p>
                  </div>
                )}
                {viewingRecipe.ingredients && (
                  <div>
                    <strong>Ingredients:</strong>
                    <p>{viewingRecipe.ingredients}</p>
                  </div>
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
              {!isFavourite(viewingRecipe) && viewingRecipe.idMeal && (
                <button
                  className="btn-favourite"
                  onClick={() => {
                    addFavourite(viewingRecipe);
                    setViewingRecipe(null);
                  }}
                >
                  ❤️ Add to Favourites
                </button>
              )}
            </div>
          </div>
        )}

        {/* EDIT RECIPE MODAL */}
        {editingRecipe && (
          <div className="modal-overlay" onClick={() => setEditingRecipe(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => setEditingRecipe(null)}
              >
                ×
              </button>
              <h2>Edit Recipe</h2>
              <input
                type="text"
                placeholder="Recipe Title *"
                value={editingRecipe.title}
                onChange={(e) =>
                  setEditingRecipe({ ...editingRecipe, title: e.target.value })
                }
              />
              <textarea
                placeholder="Description *"
                rows="4"
                value={editingRecipe.description}
                onChange={(e) =>
                  setEditingRecipe({
                    ...editingRecipe,
                    description: e.target.value,
                  })
                }
              />
              <textarea
                placeholder="Ingredients (optional)"
                rows="3"
                value={editingRecipe.ingredients || ""}
                onChange={(e) =>
                  setEditingRecipe({
                    ...editingRecipe,
                    ingredients: e.target.value,
                  })
                }
              />
              <div className="modal-actions">
                <button
                  onClick={handleUpdate}
                  className="btn-primary"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Update Recipe"}
                </button>
                <button
                  onClick={() => setEditingRecipe(null)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
  );
}
