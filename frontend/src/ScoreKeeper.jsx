import React, { useState} from 'react'
// import React from 'react'

const ScoreKeeper = () => {
    const [runs, setRuns] = useState(0);
    const [wickets, setWickets] = useState(0);
    function addRuns(num){
        console.log();
        if(wickets<10){
            if(num ==="W"){
            setWickets(wickets + 1)
            }
        
        else{
            setRuns(runs + num);
        }
        }
        else{
            console.log("All out");
        }

    }
    return(
        <>
        <div> ScoreKeeper </div>
        <p>{runs}/{wickets}</p>
        

        <button onClick={()=> addRuns(0)}>0</button>
        <button onClick={()=> addRuns(1)}>1</button>
        <button onClick={()=> addRuns(2)}>2</button>
        <button onClick={()=> addRuns(3)}>3</button>
        <button onClick={()=> addRuns(4)}>4</button>
        <button onClick={()=> addRuns(6)}>6</button>
        <button onClick={()=> addRuns("W")}>W</button>
        
        </>
    )
}
export default ScoreKeeper