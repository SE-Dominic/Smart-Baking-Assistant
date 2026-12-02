
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "./Dashboard.css";
import { getPopularRecipes, getRecipeById, fetchLikedRecipeDtos } from "../recipeapi";
import { Link } from 'react-router-dom';
import ProfileMenu from "./ProfileMenu";


// Placeholder cards for upcoming or empty recipe sections
function RecipePlaceholders({ message }) {
    return (
        <div className="upcoming-recipes">
            <p>{message}</p>

            <div className="recipe-placeholder-grid" aria-hidden="true">
                {[1, 2, 3].map((card) => (
                    <div className="recipe-placeholder-card" key={card}>
                        <span className="placeholder-image" />
                        <span className="placeholder-line" />
                        <span className="placeholder-line placeholder-line-short" />
                    </div>
                ))}
            </div>
        </div>
    );
}


// Individual recipe card with image loading animation
function PopularRecipeCard({ recipe }) {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <article className="popular-recipe">

            <div
                className={`recipe-image-wrapper ${
                    !imageLoaded ? "skeleton-shimmer" : ""
                }`}
            >
                <img
                    src={recipe.strMealThumb}
                    alt={recipe.strMeal}
                    className={imageLoaded ? "is-loaded" : ""}
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageLoaded(true)}
                />
            </div>

            <h4>{recipe.strMeal}</h4>

        </article>
    );
}


// Reusable loading skeleton cards
function RecipeLoadingCards() {
    return Array.from({ length: 3 }).map((_, index) => (
        <article
            className="popular-recipe skeleton-card"
            key={index}
            aria-hidden="true"
        >
            <div className="recipe-image-wrapper skeleton-shimmer" />
            <div className="skeleton-title skeleton-shimmer" />
        </article>
    ));
}


// Main Dashboard Page
export default function DashboardPage() {

    const [popularRecipes, setPopularRecipes] = useState([]);
    const [recipesLoading, setRecipesLoading] = useState(true);
    const [recipesError, setRecipesError] = useState("");

    const [likedRecipes, setLikedRecipes] = useState([]);
    const [likedLoading, setLikedLoading] = useState(true);
    const [likedError, setLikedError] = useState("");

    const navigate = useNavigate();


    // Fetch popular recipes
    useEffect(() => {
        let isMounted = true;

        getPopularRecipes()
            .then((recipes) => {
                if (isMounted) {
                    setPopularRecipes(recipes);
                    setRecipesLoading(false);
                }
            })
            .catch((error) => {
                if (isMounted) {
                    setRecipesError(error.message);
                    setRecipesLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);


    // Fetch recipes liked by the user
    useEffect(() => {
        let isMounted = true;

        // Replace with the logged-in user's ID later
        const userId = "demo-user";

        async function loadLikedRecipes() {
            try {
                const dtos = await fetchLikedRecipeDtos(userId, 5);

                const recipes = await Promise.all(
                    dtos.map((dto) => getRecipeById(dto.recipeId))
                );

                if (isMounted) {
                    setLikedRecipes(recipes.filter(Boolean));
                }

            } catch (error) {
                if (isMounted) {
                    setLikedError(error.message);
                }

            } finally {
                if (isMounted) {
                    setLikedLoading(false);
                }
            }
        }

        loadLikedRecipes();

        return () => {
            isMounted = false;
        };
    }, []);


    // Render popular recipes
    function displayPopularRecipes() {

        if (recipesLoading) {
            return <RecipeLoadingCards />;
        }

        if (recipesError) {
            return (
                <p role="alert" className="dashboard-message">
                    Unable to load popular recipes: {recipesError}
                </p>
            );
        }

        if (popularRecipes.length === 0) {
            return (
                <p className="dashboard-message">
                    No popular recipes are currently available.
                </p>
            );
        }

        return popularRecipes.map((recipe) => (
            <PopularRecipeCard
                key={recipe.idMeal}
                recipe={recipe}
            />
        ));
    }


    // Render recipes liked by the user
    function displayLikedRecipes() {

        if (likedLoading) {
            return (
                <div className="recipe-placeholder-grid">
                    <RecipeLoadingCards />
                </div>
            );
        }

        if (likedError) {
            return (
                <p role="alert" className="dashboard-message">
                    Unable to load liked recipes: {likedError}
                </p>
            );
        }

        if (likedRecipes.length === 0) {
            return (
                <RecipePlaceholders
                    message="Your liked recipes will appear here."
                />
            );
        }

        return (
            <div className="recipe-placeholder-grid">
                {likedRecipes.map((recipe) => (
                    <PopularRecipeCard
                        key={recipe.idMeal}
                        recipe={recipe}
                    />
                ))}
            </div>
        );
    }


    return (
        <div className="app-shell dashboard-page">

            {/* Navigation Bar */}

            <nav className="main-nav-bar">

                <h2>Smart Baking App</h2>

                <ul>
                    <li>
                        <Link to="/recipe">Recipes</Link>
                    </li>

                    <li>
                        <Link to="/about">About</Link>
                    </li>

                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>
                </ul>

                <button
                    className="profile-button"
                    type="button"
                    aria-label="Profile page coming soon"
                    title="Profile page coming soon"
                    disabled
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5.5 20c.5-3.5 2.8-5.5 6.5-5.5s6 2 6.5 5.5" />
                    </svg>
                </button>

                <ProfileMenu />
            </nav>


            <main className="dashboard-content">

                {/* Dashboard Hero */}

                <section className="dashboard-hero">

                    <span className="dashboard-eyebrow">
                        Your Personal Cookbook
                    </span>

                    <h1>Welcome to Your Kitchen</h1>

                    <p>
                        Discover new recipes, revisit your favorites,
                        and find inspiration for your next meal.
                    </p>

                    <button
                        id="startRecipe"
                        type="button"
                        onClick={() => navigate("/recipeProcessPage")}
                    >
                        Start Cooking
                    </button>

                </section>


                {/* Popular Recipes */}

                <section className="dashboard-section">

                    <div className="dashboard-section-heading">

                        <span className="dashboard-eyebrow">
                            Discover Something New
                        </span>

                        <h3>Popular Recipes</h3>

                        <p>
                            Find inspiration for your next delicious creation.
                        </p>

                    </div>

                    <div id="mostRecentRecipes">
                        {displayPopularRecipes()}
                    </div>

                </section>


                {/* User Liked Recipes */}

                <section className="dashboard-section">

                    <div className="dashboard-section-heading">

                        <span className="dashboard-eyebrow">
                            Your Collection
                        </span>

                        <h3>User Liked Recipes</h3>

                        <p>
                            Revisit the recipes that caught your attention.
                        </p>

                    </div>

                    <div id="likedRecipesByUser">
                        {displayLikedRecipes()}
                    </div>

                </section>


                {/* Favorite Recipes */}

                <section className="dashboard-section">

                    <div className="dashboard-section-heading">

                        <span className="dashboard-eyebrow">
                            Saved With Love
                        </span>

                        <h3>Favorites</h3>

                        <p>
                            Keep your favorite recipes all in one place.
                        </p>

                    </div>

                    <div id="favoritedRecipesByUser">
                        <RecipePlaceholders
                            message="Your favorite recipes will appear here."
                        />
                    </div>

                </section>

            </main>

        </div>
    );
}
