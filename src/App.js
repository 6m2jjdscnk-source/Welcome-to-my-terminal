import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [showMain, setShowMain] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [typewriterText, setTypewriterText] = useState("");
  const [showFullUI, setShowFullUI] = useState(false);

  const fullText = "Let’s find out my profile together";

  useEffect(() => {
    let i = 0;
    const type = () => {
      if (i < fullText.length) {
        setTypewriterText(fullText.substring(0, i + 1));
        i++;
        setTimeout(type, 50);
      } else {
        setShowFullUI(true);
      }
    };
    type();
  }, []);

  return (
    <div className="App">
      {!showMain ? (
        <section id="hero-section">
          <h1 className="welcome-text">Welcome to my Terminal</h1>
          <p className="sub-text">
            {typewriterText.includes("profile") ? (
              <>Let’s find out my <span className="profile-link">profile</span> together</>
            ) : typewriterText}
          </p>
          {showFullUI && (
            <button className="home-trigger" onClick={() => setShowMain(true)}>
              <i className="fas fa-home"></i> HOME
            </button>
          )}
        </section>
      ) : (
        <section id="main-content">
          <h2 style={{ textAlign: 'center', color: 'var(--primary-blue)', fontSize: '2.5rem', marginBottom: '40px' }}>Dashboard Explorer</h2>
          
          {!activePanel ? (
            <div className="nav-grid">
              <div className="card" onClick={() => setActivePanel('profile')}>
                <i className="fas fa-user-astronaut"></i>
                <h3>Profile</h3>
              </div>
              <div className="card" onClick={() => setActivePanel('skills')}>
                <i className="fas fa-code"></i>
                <h3>Capabilities</h3>
              </div>
              <div className="card" onClick={() => setActivePanel('portfolio')}>
                <i className="fas fa-briefcase"></i>
                <h3>Portfolio</h3>
              </div>
              <div className="card" onClick={() => setActivePanel('certs')}>
                <i className="fas fa-certificate"></i>
                <h3>Education</h3>
              </div>
              <div className="wide-card" onClick={() => setActivePanel('what-i-do')}>
                <i className="fas fa-rocket" style={{color: 'var(--primary-blue)', fontSize: '2rem'}}></i>
                <h3 style={{margin: 0}}>What can I do?</h3>
              </div>
            </div>
          ) : (
            <div className="details-container">
              <button className="back-btn" onClick={() => setActivePanel(null)}>
                <i className="fas fa-arrow-left"></i> BACK TO DASHBOARD
              </button>

              {activePanel === 'profile' && (
                <div className="details-panel">
                  <h3>Personal Information</h3>
                  <p><strong>Name:</strong> Mohamed</p>
                  <p><strong>Age:</strong> 20 Years Old</p>
                  <p><strong>Status:</strong> Computer Science Student</p>
                  <p><strong>Location:</strong> Egypt</p>
                </div>
              )}

              {activePanel === 'skills' && (
                <div className="details-panel">
                  <h3>Technical Expertise</h3>
                  <div style={{marginTop: '15px'}}>
                    {["React.js", "JavaScript (ES6+)", "UI/UX Design", "Tailwind CSS", "Git & GitHub"].map(s => (
                      <span key={s} className="skills-tag">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {activePanel === 'portfolio' && (
                <div className="details-panel">
                  <h3>Featured Projects</h3>
                  <p><strong>1. Sphere IQ:</strong> <a href="https://6m2jjdscnk-source.github.io/sphere-iq-landing/" target="_blank" rel="noreferrer" style={{color: '#60a5fa'}}>View Live</a></p>
                  <p><strong>2. Portfolio V1:</strong> <a href="https://6m2jjdscnk-source.github.io/personal-portfolio/" target="_blank" rel="noreferrer" style={{color: '#60a5fa'}}>View Live</a></p>
                </div>
              )}

              {activePanel === 'certs' && (
                <div className="details-panel">
                  <h3>Education</h3>
                  <p><strong>University:</strong> Ahlyia University - CS</p>
                  <p><strong>Diploma:</strong> Full Stack Development - Creativo</p>
                </div>
              )}

              {activePanel === 'what-i-do' && (
                <div className="details-panel">
                  <h3 style={{color: 'var(--primary-blue)', marginBottom: '30px'}}>What I Can Do for Your Business</h3>
                  <div className="description-row">
                    <span className="desc-title">Professional Front-end Development</span>
                    <p className="desc-text">I specialize in building the client-side of websites using React.js. I create interactive, fast, and high-quality web interfaces.</p>
                  </div>
                  <div className="description-row">
                    <span className="desc-title">UI/UX Implementation</span>
                    <p className="desc-text">I can take any design from Figma and turn it into a pixel-perfect website that works on all screens.</p>
                  </div>
                  <div className="description-row">
                    <span className="desc-title">Performance & Custom Features</span>
                    <p className="desc-text">I focus on speed optimization and integrating APIs to make your site functional and dynamic.</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default App;