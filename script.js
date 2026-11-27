const mealInput = document.getElementById("mealInput");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

async function findMeals() {
  const query = mealInput.value.trim();
  if (!query) return;

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  const data = await res.json();

  resultsDiv.innerHTML = "";

  if (!data.meals) {
    resultsDiv.innerHTML = "<p>No meals found.</p>";
    return;
  }

  // Show only the first 5 meals
  const topFive = data.meals.slice(0, 5);

  topFive.forEach((meal) => {
    resultsDiv.innerHTML += `
      <div class="card">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
        <p>${meal.strMeal}</p>
      </div>
    `;
  });
}

searchBtn.addEventListener("click", findMeals);