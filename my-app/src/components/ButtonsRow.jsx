export default function ButtonsRow({ filters = {}, onShowRecipes }) {
  // Ensure filters object exists
  const isEnabled = Object.values(filters).some(
    value =>
      (Array.isArray(value) && value.length) ||
      (typeof value === "string" && value)
  );

  return (
    <div className="show-recipes-container">
      <button
        className="show-recipes-btn"
        disabled={!isEnabled}
        onClick={onShowRecipes}
      >
        Zobrazit recepty
      </button>
    </div>
  );
}
