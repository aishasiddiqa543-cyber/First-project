import "./index.css";

function App() {

  // Task 2 (JSX Expressions)
  const developer1 = {
    name: "Aisha Siddiqa",
    profession: "Frontend Developer",
    experience: 2,
    bio: "Passionate React developer who loves building responsive websites.",
    image: "https://images.unsplash.com/photo-1729201025889-9d2a20fd5afd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bmlxYWJ8ZW58MHx8MHx8fDA%3D",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  };

  const developer2 = {
    name: "Ali Khan",
    profession: "UI/UX Designer",
    experience: 3,
    bio: "Creative designer with modern UI experience.",
    image: "https://i.pravatar.cc/150?img=12",
    skills: ["Figma", "Adobe XD", "HTML", "CSS"]
  };

  const developer3 = {
    name: "Sara Ahmed",
    profession: "Full Stack Developer",
    experience: 5,
    bio: "Building complete web applications using React and Node.js.",
    image: "https://i.pravatar.cc/150?img=20",
    skills: ["React", "Node.js", "Express", "MongoDB"]
  };

  const developers = [developer1, developer2, developer3];

  return (
    <>
      <h1
        style={{
          color: "darkblue",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        Developer Profiles
      </h1>

      <div className="container">
        {developers.map((developer, index) => (
          <div
            className="profile-card"
            key={index}
            style={{ padding: "20px" }}
          >
            <img
              src={developer.image}
              alt={developer.name}
              className="profile-image"
            />

            <h2 className="profile-name">{developer.name}</h2>

            <p>
              <strong>Profession:</strong> {developer.profession}
            </p>

            <p>
              <strong>Experience:</strong> {developer.experience} Years
            </p>

            <p>{developer.bio}</p>

            <h3>Skills</h3>

            <ul className="skills-list">
              {developer.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            <button
              className="contact-button"
              style={{
                backgroundColor: "royalblue",
                color: "white",
                border: "none",
                padding: "10px 20px",
                cursor: "pointer",
              }}
            >
              Contact
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

