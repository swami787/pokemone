import './Search.css';
function Search() {

  return (
    <div className="search-container">
      <input 
      id="search-input"
        type="text" 
        placeholder=" Pokémon name..." 
        // className="search-input" 
        // aria-label="Search Pokémon"
      />
    </div>
  )

}
export default Search;