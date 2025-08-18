import FiltersPanel from "./FiltersPanel";
import Results from "./Results";

export default function Menu({
  filters,
  setFilters,
  filtersVisible,
  toggleFilters,
  handleCheckboxChange,
  results,
  getRecipeTotalPrice
}) {
  return (
    <div className="menu">
      <h4>Vyhledávač receptů</h4>
      <button onClick={toggleFilters} className="toggle-filters">
        {filtersVisible ? "Skrýt filtry" : "Zobrazit filtry"}
      </button>

      <FiltersPanel
        filters={filters}
        setFilters={setFilters}
        filtersVisible={filtersVisible}
        handleCheckboxChange={handleCheckboxChange}
      />

      <Results results={results} getRecipeTotalPrice={getRecipeTotalPrice} />
    </div>
  );
}
