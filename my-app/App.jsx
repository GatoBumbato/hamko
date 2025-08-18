import { useState, useEffect } from "react";
import BannerLeft from "./src/components/BannerLeft.jsx";
import BannerRight from "./src/components/BannerRight.jsx";
import "./src/assets/styles/main.scss";

const productFiles = [
  import("./src/assets/albertProducts.json"),
  import("./src/assets/kauflandProducts.json"),
  import("./src/assets/lidlProducts.json"),
  import("./src/assets/pennyProducts.json"),
];
const recipesFile = import("./src/assets/recipes.json");

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    maxPrice: "",
    maxTime: "",
    servings: "",
    categories: [],
    diets: [],
    excludeAllergens: [],
  });
  const [results, setResults] = useState([]);
  const [showRecipes, setShowRecipes] = useState(false);

  useEffect(() => {
    async function fetchData() {
      try {
        const productDataArray = await Promise.all(productFiles);
        setProducts(productDataArray.flatMap(f => f.default));
        const recipesData = await recipesFile;
        setRecipes(recipesData.default);
      } catch (err) {
        console.error(err);
      }
    }
    fetchData();
  }, []);

  const getRecipeTotalPrice = (recipe) => {
    if (!products.length) return 0;
    return recipe.ingredients.reduce((total, ingredient) => {
      const product = products.find(p => p.id === ingredient.id);
      if (!product) return total;
      const quantityNumber = parseFloat(product.quantity);
      if (isNaN(quantityNumber)) return total;
      return total + (product.price / quantityNumber) * ingredient.amount;
    }, 0);
  };

  const filterRecipes = (filters) => {
    return recipes.filter(recipe => {
      const totalPrice = getRecipeTotalPrice(recipe);
      if (isNaN(totalPrice)) return false;
      if (filters.maxPrice && totalPrice > Number(filters.maxPrice)) return false;
      if (filters.maxTime && recipe.timeMinutes > Number(filters.maxTime)) return false;
      if (filters.servings && recipe.servings !== Number(filters.servings)) return false;
      if (filters.diets.length && !filters.diets.every(d => recipe.diets.includes(d))) return false;
      if (filters.excludeAllergens.length &&
          filters.excludeAllergens.some(a => recipe.allergens.includes(a))) return false;
      if (filters.categories.length &&
          !filters.categories.some(c => recipe.categories.includes(c))) return false;
      return true;
    });
  };

  useEffect(() => {
    if (recipes.length && products.length) {
      setResults(filterRecipes(filters));
    }
  }, [filters, recipes, products]);

  return (
    <div className="container">
      {!showRecipes && (
        <div className="banner-whole">
          <BannerLeft />
          <BannerRight
            filters={filters}
            setFilters={setFilters}
            results={results}
            onShowRecipes={() => setShowRecipes(true)}
          />
        </div>
      )}

      {showRecipes && (
        <div className="recipe-list-full">
          <button className="back-btn" onClick={() => setShowRecipes(false)}>
            Zpět na filtry
          </button>
          {results.map(recipe => (
            <div key={recipe.id} className="recipe-item">
              <h3>{recipe.name}</h3>
              <p>Porce: {recipe.servings}</p>
              <p>Čas přípravy: {recipe.timeMinutes} minut</p>
              <p>Cena: {getRecipeTotalPrice(recipe).toFixed(2)} Kč</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
