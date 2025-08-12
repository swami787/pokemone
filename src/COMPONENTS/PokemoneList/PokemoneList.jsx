import {  useEffect, useState } from "react";
import axios from "axios";
import './PokemoneList.css';
import Pokemone from "../Pokemone/Pokemone.";

const pokedurl = 'https://pokeapi.co/api/v2/pokemon'

function PokemoneList() {
  const[pokemoneList, setPokemoneList] = useState([]);
  const [loading, setLoading] = useState(true);

  async function downloadPokemones() {
    const response = await axios.get(pokedurl);
    const pokemoneResults = response.data.results;
    const pokemoneResultPromise = pokemoneResults.map((pokemone) => axios.get(pokemone.url) )
    const pokemoneData = await axios.all(pokemoneResultPromise);
      console.log(pokemoneData);
      const res = pokemoneData.map((pokeData) => {
        const pokemone = pokeData.data;
        return{
          id: pokemone.id,
          name: pokemone.name, 
          Image:( pokemone.sprites.other) ? pokemone.sprites.other.dream_world.front_default : pokemone.sprites.front_shiny,
          types: pokemone.types
        }
      });
      console.log(res);
      setPokemoneList(res);
      setLoading(false);
  }
  useEffect( () => {
    downloadPokemones();
  }, []);

  
  return (
    <div className="pokemone-list">
       <div>     pokemone list</div>
     {(loading) ? 'Loading...' : 
     pokemoneList.map((p) => <Pokemone name={p.name} image={p.Image} key={ p.id} /> 
      )}
    </div>
    
  )

}
export default PokemoneList;