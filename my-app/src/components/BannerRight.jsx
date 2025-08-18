import FiltersPanel from "./FiltersPanel.jsx";
import ButtonsRow from "./ButtonsRow.jsx";

export default function BannerRight({
  filters,
  setFilters,
  onShowRecipes,
  results,
}) {
  return (
    <div className="banner-right">
      <ButtonsRow filters={filters} onShowRecipes={onShowRecipes} />

      <FiltersPanel filters={filters} setFilters={setFilters} />
    </div>
  );
}
