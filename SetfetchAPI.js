import { useEffect, useState } from "react";

function SetfetchAPI(url) {
    const [data, setload] = useState(true);
    const [error,setError] = useState("");
    const [load, setprod] = useEffect([]);

    useEffect(() => {
        try{
            const res = await.fetch(url);
            if(res !== null) {
                const resp = await res.json();
                setproducts(resp.Products);
            } else {
                throw new error;
            }
        } catch(error){
            setError("Error detected")
        }
        callAPI();
    },[])
     return {
        load,error,prod
     }
    
}
