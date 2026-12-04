import RecipeApiService from "./recipeApiService.js";
const BASE = "https://www.themealdb.com/api/json/v1/1";
//free api used at http://themealdb.com 

const recipeApi = new RecipeApiService(BASE);

export function getPopularRecipes() { //called in Dashboard.jsx
    return recipeApi.getPopularRecipes();
}

export function getRecipeById(id) {
    return recipeApi.getRecipeById(id);
}

const USE_MOCK = true; // set to false once the liked_recipes table exists
// DTO shape for now: { recipeId: string, likedAt: string }
export async function fetchLikedRecipeDtos(userId, limit = 5) {
    if (USE_MOCK) {
        return [
            { recipeId: "52772", likedAt: "2026-10-28T10:00:00Z" },
            { recipeId: "52959", likedAt: "2026-10-27T10:00:00Z" },
            { recipeId: "52844", likedAt: "2026-10-26T10:00:00Z" },
        ];
    }

    //const { supabase } = await import("./supabase"); // adjust to client file
    const { data, error } = await supabase
        .from("liked_recipes")
        .select("recipe_id, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(limit);
    if (error) throw error;

    return data.map((row) => ({ recipeId: row.recipe_id, likedAt: row.created_at }));
}