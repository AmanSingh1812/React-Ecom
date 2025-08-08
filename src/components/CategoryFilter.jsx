import { useEffect, useState } from "react";

function CategoryFilter({setCategory}){
   const category_list = "https://dummyjson.com/products/categories";
   const [categories,setCategories] = useState([]);
   useEffect(()=>{
      fetch(category_list)
      .then((resp) => resp.json())
      .then((data) => setCategories(data))
   },[])


   return(
      <select className="form-select" onChange={(e)=>{setCategory(e.target.value)}}>
        <option value=""> All categories</option>
         {categories.map((cat)=>(
            <option key={cat.slug} value={cat.slug}>{cat.name}</option>
         ))}
      </select>
   )
}

export default CategoryFilter;