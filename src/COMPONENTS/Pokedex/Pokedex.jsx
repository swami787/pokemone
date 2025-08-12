import PokemoneList from "../PokemoneList/PokemoneList";
import Search from "../Search/Search";
import './Pokedex.css';

function Pokedex () {
  return (
    <div className="pokedex">
      <h1 id="poke">Pokedex</h1>
      <Search />
      <PokemoneList />
    </div>
  )
}




export default Pokedex;