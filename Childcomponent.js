export default function Childcomponent({dataf}) {
    const sendvalue = () => {
        dataf("This is from child");
    }
    return (
        <div> 
            <h2> This is Child</h2>
            <button onClick={sendvalue}> Send value</button>
        </div>
    )
}