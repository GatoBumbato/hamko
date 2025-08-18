export default function Results({ results, getRecipeTotalPrice }) {
  return (
    <div className="results">
      {results.length === 0
        ? "Žádné recepty zatím"
        : results.map(r => (
            <div key={r.id} className="recipe-item">
              {r.name} — {getRecipeTotalPrice(r).toFixed(2)} Kč — {r.timeMinutes} min
            </div>
          ))}
    </div>
  );
}
