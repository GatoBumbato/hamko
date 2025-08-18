import Service from "./Service.jsx";

export default function ServicesRow() {
  return (
    <div className="services-row">
      <Service iconClass="fa-solid fa-shopping-cart" text="Levné nákupy" />
      <Service iconClass="fas fa-pizza-slice" text="Jednoduchá jídla" style={{ fontSize: "28px", color: "#fff" }} />
    </div>
  );
}
