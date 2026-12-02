export default function SkillBadge({ label, color = "#3b82f6" }) {
  return (
    <span style={{
      backgroundColor: color,
      color: "white",
      padding: "4px 12px",
      borderRadius: "999px",
      fontSize: "12px",
      fontWeight: "600",
      display: "inline-block",
      margin: "2px"
    }}>
      {label}
    </span>
  );
}