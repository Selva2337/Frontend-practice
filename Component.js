import { useEffect, useState } from "react";

function Component() {
    const [recipes, setUsers]=useState([]);
    useEffect (() => {
        fetch("https://dummyjson.com/recipes")
        .then((resp) => resp.json())
        .then((data) => setUsers(data.recipes))
        .then((data)=> console.log(data));
  }, []);
  return(
    <>
    <h1>Welcome</h1>
    <table>
        <thead>
            <tr>
              <th>Id</th>
                <th>Name</th>
                <th>Ingredients</th>
                <th>Instructions</th>
                <th>PrepTimeMinutes  </th>
                <th>CookTimeMinutes</th>
            </tr>
        </thead>
        <tbody>
           {recipes.map((recipe) => 
            <tr key={recipe.id}>
              <td> {recipe.id} </td>
                <td> {recipe.name} </td>
                <td> {recipe.ingredients} </td>
                <td> {recipe.instructions} </td>
                <td> {recipe.prepTimeMinutes} </td>
                <td> {recipe.cookTimeMinutes} </td>
              <td ><div class="d-grid gap-2 d-md-flex justify-content-md-end">
</div></td> 
            </tr>
          )}
        </tbody>
      </table>


        </>
    );
}
export default Component;