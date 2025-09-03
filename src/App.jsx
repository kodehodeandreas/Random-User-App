import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    try {
      const response = await axios.get("https://randomuser.me/api/");
      setUser(response.data.results[0]);
    } catch (error) {
      console.error("Feil ved henting:", error);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <>
      <header>
        <h1>Random User App</h1>
        <nav>
          <a href="#home">Hjem</a>
          <a href="#prosjekt">Prosjekt</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <h2>Velkommen til min Random User App</h2>
        <p>
          Dette er et lite prosjekt laget med <strong>Vite</strong> og{" "}
          <strong>axios</strong>. Prosjektet henter data fra et API og viser en
          tilfeldig bruker.
        </p>
      </section>

      <section className="app-section" id="prosjekt">
        <div className="app-container">
          <h2>Random User App</h2>
          {user ? (
            <div className="user-card">
              <img src={user.picture.large} alt="profile" />
              <h2>
                {user.name.first} {user.name.last}
              </h2>
              <p>{user.email}</p>
              <p>{user.location.country}</p>
              <button onClick={fetchUser}>Ny bruker</button>
            </div>
          ) : (
            <p>Stay tuned...</p>
          )}
        </div>
      </section>

      <footer id="kontakt">
        <p>
          Laget av <strong>@kodehodeandreas</strong>
        </p>
      </footer>
    </>
  );
}

export default App;
