const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer style={{ textAlign: "center", padding: "32px", marginTop: "48px", borderTop: "1px solid #e2e8f0", color: "#64748b" }}>
      <p>&copy; {currentYear} Developer Profiles Dashboard. All rights reserved.</p>
    </footer>
  );
}