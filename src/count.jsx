import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0)
    const [six,setSix] =useState(0)

    const handleSixes = () =>{
        const updatedsix=six + 1;
        setSix(updatedsix);
        const newCount=count +6;
        setCount(newCount);

        
    }


    const handleCount = () =>{
        const newCount=count +1;
        setCount(newCount);

       
    }

    return(
        <>

        {
            count > 49 && <p style={{color:'red'}}>You score 50 and 50</p>
            
        }
        <p>Count : {count}</p>
        <p>Count Sixes : {six}</p>
        <p>how are you</p>

        <button onClick={handleCount}>Add</button>
        {/* <p>Sixes : {six}</p> */}
        {/* <button onClick={handleSixes}>Sixes</button> */}
        <button onClick={handleSixes}>Sixes</button>

         

        </>
        
        
    )
}