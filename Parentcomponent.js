import Childcomponent from "./Childcomponent";

export default function Parentcomponent() {
    const receiveData = (childData) => {
        console.log("data from Child: ", childData);
    }
    return(
        <div>
         <h1> Selvaranjani</h1>
         <Childcomponent dataf = {receiveData} />
         </div>

    );
}