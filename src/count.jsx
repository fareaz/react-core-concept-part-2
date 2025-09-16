import { useState } from "react"

export default function Count(){


    const [count, setCount]  = useState(0);

    const handelAdd =()=>{
        const newCount = count + 1;
        setCount(newCount)
    }
    const style ={
        padding:"10px",
        border:"2px solid red",
        borderRadius:"10px",
    }
    return(
        <div style={style}>
            <h1>Count:{count}</h1>
            <button onClick={handelAdd}>ADD</button>
        </div>
    )
}