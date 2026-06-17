const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const recipeContainer = document.getElementById("recipeContainer");
const loading = document.getElementById("loading");

const modal = document.getElementById("recipeModal");
const recipeDetails = document.getElementById("recipeDetails");
const closeBtn = document.getElementById("closeBtn");

async function searchRecipes() {

    const searchTerm = searchInput.value.trim();

    if (searchTerm === "") {
        alert("Please enter a recipe name.");
        return;
    }

    recipeContainer.innerHTML = "";
    loading.textContent = "Loading recipes...";

    try {

        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`
        );

        const data = await response.json();

        loading.textContent = "";

        if (data.meals === null) {
            recipeContainer.innerHTML =
                `<p class="message">No recipes found 😔</p>`;
            return;
        }

        displayRecipes(data.meals);

    } catch (error) {

        loading.textContent = "";

        recipeContainer.innerHTML =
            `<p class="message">Something went wrong. Check your internet connection.</p>`;

        console.log(error);
    }
}

function displayRecipes(meals) {

    recipeContainer.innerHTML = "";

    meals.forEach(meal => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            
            <div class="card-content">
                <h3>${meal.strMeal}</h3>

                <button onclick="showRecipe(${meal.idMeal})">
                    View Recipe
                </button>
            </div>
        `;

        recipeContainer.appendChild(card);
    });
}

async function showRecipe(id) {

    try {

        const response = await fetch(
            `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        const data = await response.json();

        const meal = data.meals[0];

        let ingredients = "";

        /*
            Ingredients are stored in
            strIngredient1, strIngredient2, etc.
        */
        for (let i = 1; i <= 20; i++) {

            const ingredient = meal[`strIngredient${i}`];
            const measure = meal[`strMeasure${i}`];

            if (ingredient && ingredient.trim() !== "") {

                ingredients += `
                    <li>${measure} ${ingredient}</li>
                `;
            }
        }

        recipeDetails.innerHTML = `
            <h2>${meal.strMeal}</h2>

            <div class="ingredients">
                <h3>Ingredients</h3>
                <ul>
                    ${ingredients}
                </ul>
            </div>

            <div class="instructions">
                <h3>Instructions</h3>
                <p>${meal.strInstructions}</p>
            </div>
        `;

        modal.style.display = "block";

    } catch (error) {

        alert("Unable to load recipe details.");
        console.log(error);
    }
}


closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (event) => {

    if (event.target === modal) {
        modal.style.display = "none";
    }
});

searchBtn.addEventListener("click", searchRecipes);

searchInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        searchRecipes();
    }
});