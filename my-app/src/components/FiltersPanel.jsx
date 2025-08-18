import { useState } from "react";

export default function FiltersPanel({ filters, setFilters }) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleFilters = () => setIsOpen(!isOpen);

  const handleCheckboxChange = (category, value) => {
    setFilters(prev => {
      const prevArray = prev[category];
      if (prevArray.includes(value)) {
        return { ...prev, [category]: prevArray.filter(v => v !== value) };
      } else {
        return { ...prev, [category]: [...prevArray, value] };
      }
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="menu">
      <h4>Filtry</h4>
      <button className="toggle-filters" onClick={toggleFilters}>
        {isOpen ? "Skrýt filtry" : "Zobrazit filtry"}
      </button>

      <div className={`filters-panel ${isOpen ? "open" : ""}`}>
        <div>
          <label>
            Cena do:
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <div>
          <label>
            Doba přípravy do (min):
            <input
              type="number"
              name="maxTime"
              value={filters.maxTime}
              onChange={handleInputChange}
            />
          </label>
        </div>
        <div>
          <label>
            Porce:
            <input
              type="number"
              name="servings"
              value={filters.servings}
              onChange={handleInputChange}
            />
          </label>
        </div>

        {/* Kategorie */}
        <div>
          <label>
            Kategorie:
            {["Polévky", "Hlavní jídla", "Dezerty"].map(cat => (
              <span key={cat}>
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat)}
                  onChange={() => handleCheckboxChange("categories", cat)}
                />
                {cat}
              </span>
            ))}
          </label>
        </div>

        {/* Dietní omezení */}
        <div>
          <label>
            Dieta:
            {["Veganská", "Bezlepková", "Bez laktózy"].map(d => (
              <span key={d}>
                <input
                  type="checkbox"
                  checked={filters.diets.includes(d)}
                  onChange={() => handleCheckboxChange("diets", d)}
                />
                {d}
              </span>
            ))}
          </label>
        </div>

        {/* Alergeny */}
        <div>
          <label>
            Vyloučit alergeny:
            {["Ořechy", "Mléko", "Lepek"].map(a => (
              <span key={a}>
                <input
                  type="checkbox"
                  checked={filters.excludeAllergens.includes(a)}
                  onChange={() => handleCheckboxChange("excludeAllergens", a)}
                />
                {a}
              </span>
            ))}
          </label>
        </div>
      </div>
    </div>
  );
}
