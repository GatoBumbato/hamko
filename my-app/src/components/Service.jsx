export default function Service({ iconClass, text, style }) {
  return (
    <p className="services-row__item">
      <i className={iconClass} style={style}></i> {text}
    </p>
  );
}
