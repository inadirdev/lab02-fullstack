const currentDate = new Date().toLocaleDateString();
const currentHour = new Date().getHours();

export default function AboutMe() {
  const name = "Nadir Hussain";
  const department = "Computer Science";
  const semester = "Fifth Semester";
  const startYear = 2024;
  const graduationYear = startYear + 4;
  
  // Change this to false for the second screenshot requirement!
  const isOpenToWork = true; 
  
  const skills = ["React", "JavaScript", "CSS", "HTML", "Node.js"];

  // Ternary expression
  const greeting = currentHour < 12 ? "Good morning" : "Good afternoon";

  return (
    <>
      {/* About Me Section */}
      <div style={{ 
        backgroundColor: "#1e293b", 
        color: "white", 
        padding: "24px", 
        borderRadius: "12px", 
        marginBottom: "32px" 
      }}>
        <h2>About Me</h2>
        <p>Hello, I am <strong>{name}</strong> from the <strong>{department}</strong> department, currently in my <strong>{semester}</strong>.</p>
        
        {/* Calculation */}
        <p>I will graduate in <strong>{graduationYear}</strong>.</p>
        
        {/* Current Date and Ternary */}
        <p>Today is <strong>{currentDate}</strong>. {greeting}!</p>
        
        {/* Logical AND */}
        {isOpenToWork && (
          <p style={{ color: "#22c55e", fontWeight: "bold", marginTop: "8px" }}>
            🟢 Open to work
          </p>
        )}

        <div style={{ marginTop: "16px" }}>
          <p><strong>My Skills:</strong></p>
          {/* Map with keys */}
          <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}