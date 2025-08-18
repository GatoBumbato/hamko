import ServicesRow from "./ServicesRow.jsx";

export default function BannerLeft() {
  return (
    <div className="banner-left">
      <header><div className="txt">hamko</div></header>
      <h1>
        Vař chytře.<br />Ušetři každý <span className="highlight-green">den.</span>
      </h1>
      <h2>Bohatství je o chytrém výběru</h2>
      <h3>Nabízíme</h3>
      <ServicesRow />
    </div>
  );
}



