import Header from './components/Header';
import AboutMe from './components/AboutMe';
import ProfileList from './components/ProfileList';
import Footer from './components/Footer';
import { profiles } from './data/profiles';

export default function App() {
  const handleContact = (name) => {
    alert("Contacting " + name);
  };

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
      <Header />
      
      <main style={{ padding: "32px 0" }}>
        <AboutMe />
        
        <section>
          <h2 style={{ fontSize: "28px", marginBottom: "8px", color: "#1e293b" }}>Meet Our Developers</h2>
          <p style={{ color: "#64748b", marginBottom: "24px" }}>Click contact to reach out to our team members.</p>
          
          <ProfileList profiles={profiles} onContact={handleContact} />
        </section>
      </main>
      
      <Footer />
    </div>
  );
}