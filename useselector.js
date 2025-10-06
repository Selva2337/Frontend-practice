import { useSelector } from "react-redux";      

function Storefetch() {
    const FetchState = useSelector((state) => state.custom.users);
    console.log(FetchState);
    return(
        <>
        <h1>Store Fetch Component</h1>
        </>
    );
   
}
export default Storefetch;