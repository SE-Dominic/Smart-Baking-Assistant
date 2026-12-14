import ApiService from "./apiServiceBaseClass.js";

//subclass from ApiService (getters, setters)
class RecipeApiService extends ApiService {
    async getPopularRecipes() { //populate an arrow with 4 api calls for random recipes
        const requests = Array.from({ length: 4 }, async () => {
            const response = await fetch(`${this.getURL()}/random.php`); //make api call
            if (!response.ok) {
                throw new Error(`Recipe request failed with status ${response.status}`);
            }
            const data = await response.json(); //format data to json
            const recipe = data.meals?.[0];
            if (!recipe) {
                throw new Error("Recipe API returned no recipe");
            }
            return recipe;
        });
        return Promise.all(requests); //return an array of completed async api calls with recipe information
    }
    async getRecipeById(id) { //needed to return information on specific recipe
        const res = await fetch(`${this.getURL()}/lookup.php?i=${encodeURIComponent(id)}`);
        if (!res.ok) {
            throw new Error(`Recipe lookup failed with status ${res.status}`);
        }
        const data = await res.json(); //format to json type
        const meal = data.meals?.[0]; //will return undefined if 0 index from data is not available
        if (!meal) return null;
        return meal;
    }
}

export default RecipeApiService;