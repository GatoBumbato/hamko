import albertProducts from "./albertProducts.json";
import kauflandProducts from "./kauflandProducts.json";
import lidlProducts from "./lidlProducts.json";
import pennyProducts from "./pennyProducts.json";


const allProducts = [
  ...albertProducts,
  ...kauflandProducts,
  ...lidlProducts,
  ...pennyProducts
];

export default allProducts;
