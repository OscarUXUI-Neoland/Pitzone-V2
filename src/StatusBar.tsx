export default function StatusBar({
  tone = "brand",
}: {
  tone?: "brand" | "light";
}) {
  return (
    <div className={`statusbar statusbar-${tone}`} aria-label="Barra de estado">
      <span>9:41</span>
      <img
        src={`/assets/${tone === "light" ? "130ff.svg" : "97776.svg"}`}
        alt=""
      />
    </div>
  );
}
