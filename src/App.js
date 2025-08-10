import { useEffect, useState } from "react";

const BASE_URL = "https://dattebayo-api.onrender.com";

function App() {
  const [characters, setCharacters] = useState([]);

  const getCharacters = async () => {
    try {
      const res = await fetch(`${BASE_URL}/characters`);
      const data = await res.json();
      setCharacters(data.characters || []);
    } catch {
      console.log("Something went wrong!");
    }
  };

  useEffect(() => {
    getCharacters();
  }, []);

  return (
    <div className="App">
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: 10,
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        {characters.map(({ id, name, images }) => {
          return (
            <div
              key={id}
              style={{
                height: 300,
                width: 200,
                border: "1px solid black",
              }}
            >
              <p>{name}</p>

              <img
                alt="character_name"
                src={images[0]}
                style={{
                  objectFit: "contain",
                  height: 300,
                  width: 200,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
