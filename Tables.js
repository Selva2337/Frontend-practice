import { useEffect, useState } from "react";

function Tables(){
    const [recipes, setusers]=useState([]);

    useEffect(() => {
        fetch="https://dummyjson.com/"
        .then ((res) => res.json())
        .then ((setusers) => (data.recipes))
        .then ((data)=> console.log(data));
    },[]);

    return(
        <>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Ingredients</th>
                <th>Instructions</th>
                <th>prepTimeMinutes</th>
                <th>cookTimeMinutes</th>
            </tr>
        </thead>
        <tbody>
            {users.map((user)=>(
                <tr key={recipe.id}>
                <td> {recipe.id} </td>
                <td> {recipe.name} </td>
                <td> {recipe.ingredients} </td>
                <td> {recipe.instructions} </td>
                <td> {recipe.prepTimeMinutes} </td>
                <td> {recipe.cookTimeMinutes} </td>
                <td>
                    <div></div>
                </td>
            ))}
        </tbody>
        
        
        </>
    )
}