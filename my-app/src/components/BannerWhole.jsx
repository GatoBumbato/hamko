import BannerLeft from "./components/BannerLeft";
import BannerRight from "./components/BannerRight";

export default function App(props) {
  return (
    <div className="banner-whole">
      <BannerLeft />
      <BannerRight
        filters={props.filters}
        setFilters={props.setFilters}
        toggleFilters={props.toggleFilters}
        filtersVisible={props.filtersVisible}
        onCheckboxChange={props.onCheckboxChange}
        categories={props.categories}
        results={props.results}
        getRecipeTotalPrice={props.getRecipeTotalPrice}
      />
    </div>
  );
}