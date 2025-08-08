function SearchBar({setSearch}){
return(
   <>
   <input type="text" placeholder="Search-Product" className="form-control" onChange={(e)=>{setSearch(e.target.value)}}/>
   </>
)
}
export default SearchBar;