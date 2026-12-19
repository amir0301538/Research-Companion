export default function Icon({
  name,
  className = "",
  filled = false,
  ...props
}) {
  return (
    <span
      className={`material-symbols-outlined ${filled ? "icon-filled" : ""} ${className}`}
      aria-hidden="true"
      {...props}
    >
      {name}
    </span>
  );
}
