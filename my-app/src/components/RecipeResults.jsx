export default function RecipeResults({ results, getRecipeTotalPrice }) {
  if (!results || results.length === 0) {
    return <div className="results">Žádné recepty zatím</div>;
  }

  return (
    <div className="results">
      {results.map(recipe => {
        let price = 0;
        try {
          price = getRecipeTotalPrice(recipe);
        } catch (e) {
          price = null;
        }
        return (
          <div key={recipe.id} className="recipe-item">
            {recipe.name ?? "Neznámý recept"} —{" "}
            {typeof price === "number" && !isNaN(price) ? price.toFixed(2) : "?"} Kč —{" "}
            {recipe.timeMinutes ?? "?"} min
          </div>
        );
      })}
    </div>
  );
}
