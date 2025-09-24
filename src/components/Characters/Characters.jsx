
import { useEffect, useState } from "react";
import "./characters.css";
import narutoLoader from "../../assets/naruto-loader.gif";
import noResult from "../../assets/no-result.gif";

const BASE_URL = "https://dattebayo-api.onrender.com";


export const Characters = () => {


    const [characters, setCharacters] = useState([]);
    const [search, setSearch] = useState("");
    const [favCharacters, setFavCharacters] = useState([]);
    const [loading, setLoading] = useState(true);

    const getCharacters = async () => {
        setLoading(true)
      try {
        const res = await fetch(`${BASE_URL}/characters`);
        const data = await res.json();
        setCharacters(data.characters || []);
      } catch {
        console.log("Something went wrong!");

      }
      finally{
        setLoading(false)

      }
    };
  
    useEffect(() => {
      getCharacters();
    }, []);

    const searchHandler = (e) => {
      setSearch(e.target.value.toLowerCase());
    }; 
    
    const filteredCharacters = characters.filter((character) => character.name.toLowerCase().includes(search));

    console.log(favCharacters);
    


  return (
    <section className="characters-sect ">
      <input type="text" onChange={searchHandler} name="search" placeholder="Search for characters" className="search-input"/>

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

        {
        !filteredCharacters.length ? 
        (loading?
            <img src={narutoLoader} alt="Getting characters" className="loading-gif"/> :
            <>
            <img style={{display:"block"}} src={noResult} alt="no characters found" className="no-characters-video"/>
            <p style={{display:"block"}}>No results!</p>
            </>
        
        ):
        
        filteredCharacters.map(({ id, name, images }) => {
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

<button className="fav-button" onClick={() => setFavCharacters([...favCharacters, { id, name, images }])}> ♡ ❤️</button>

              <img
                alt={name}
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
    </section>
  );
};