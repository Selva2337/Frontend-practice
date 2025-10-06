import { useRef, useState } from "react";

function Usereference (){
    const [number,SetNumber] = useState(0);
    function incrementNumber(){
        increment.current = increment.current+1;
        console.log(incrementNumber.current);
    }
     
    const increment = useRef(0);

    return(
        <>
        <h1>The output was {increment.current}</h1>
        <button onClick={incrementNumber}>Add</button>
        <button onClick={updateNumber}>Update</button>
        </>
    )
 
}
export default Usereference;