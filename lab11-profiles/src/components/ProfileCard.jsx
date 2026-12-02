import SkillList from './SkillList';
import styles from './ProfileCard.module.css';

export default function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children
}) {
  const initials = name.split(" ").map(n => n[0]).join("").toUpperCase();
  
  return (
    <article className={`${styles.card} ${isAvailable ? styles.available : styles.unavailable}`}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div className={styles.avatar}>{initials}</div>
        <div>
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.role}>{role}</p>
        </div>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: "600" }}>
          <span>Skill Level</span>
          <span>{level}%</span>
        </div>
        <div className={styles.levelBarTrack}>
          <div style={{ width: `${level}%`, height: "100%", backgroundColor: "#3b82f6", borderRadius: "4px" }}></div>
        </div>
      </div>

      <div>
        <p style={{ fontSize: "14px", fontWeight: "600" }}>Skills:</p>
        <SkillList skills={skills} />
      </div>

      <p className={styles.email}>📧 {email}</p>
      
      <p style={{ fontSize: "13px", color: isAvailable ? "#16a34a" : "#dc2626", fontWeight: "bold" }}>
        {isAvailable ? "🟢 Available" : "⚪ Not available"}
      </p>

      {/* Render children prop if provided */}
      {children && <div className={styles.note}>{children}</div>}

      {/* Contact Button */}
      <button className={styles.contactBtn} onClick={() => onContact(name)}>
        Contact
      </button>
    </article>
  );
}