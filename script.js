async function getRecipes() {
  const query = document.getElementById("searchInput").value;
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();

    resultsDiv.innerHTML = "";

    if (data.meals) {
      data.meals.forEach(meal => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h3>${meal.strMeal}</h3>
          <a href="${meal.strSource || meal.strYoutube}" target="_blank">View Recipe</a>
        `;
        resultsDiv.appendChild(card);
      });
    } else {
      resultsDiv.innerHTML = "<p>No recipes found. Try again!</p>";
    }
  } catch (error) {
    resultsDiv.innerHTML = "<p>Error fetching data. Please try again later.</p>";
  }
}
