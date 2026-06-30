async function getRecipes() {
  try {
    const recipeRef = document.querySelector("#recipeName").value;
    const recipePromise = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${recipeRef}`,
    );
    const data = await recipePromise.json();
    const meals = data.meals;
    console.log(meals);
    const recipeDivRef = document.querySelector("#recipes");
    meals.map((ml) => {
      recipeDivRef.innerHTML =
        recipeDivRef.innerHTML +
        `
    <div>
    <h1>${ml.strMeal}</h1>
    <img src="${ml.strMealThumb}"
    width="100" height="100">
    <p>${ml.strCountry}</p>
    </div>`;
    });
  } catch (err) {
    console.log(err);
    alert("Something went wrong");
  }
}