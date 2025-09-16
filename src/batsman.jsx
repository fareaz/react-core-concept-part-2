import { useState } from "react"

export default function Batsman(){

    const[runs,setRuns] = useState(0)
    const[sixes,setSixes] = useState(0)
    const singleRun =()=>{
        setRuns(runs+1)
    }
    const fourRun =()=>{
        setRuns(runs+4)
    }
    const sixRun =()=>{
        setSixes(sixes+1)
        setRuns(runs+6)
    }

    return(
        <div>
            <p><small>six:{sixes}</small></p>
            <h3>Player : Hero alm </h3>
            {runs >=50 && <h2>Congratulations! You have scored a half century</h2>}
            <h3>score:{runs}</h3>
            <button onClick={singleRun}>single</button>
            <button onClick={fourRun}>four</button>
            <button onClick={sixRun}>six</button>
        </div>
    )
}