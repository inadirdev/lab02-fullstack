import SkillBadge from './SkillBadge';

export default function SkillList({ skills }) {
  if (!skills || skills.length === 0) {
    return <p style={{ fontStyle: "italic", color: "#64748b", fontSize: "14px" }}>No skills listed</p>;
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "8px" }}>
      {skills.map((skill, index) => (
        <SkillBadge key={index} label={skill} />
      ))}
    </div>
  );
}