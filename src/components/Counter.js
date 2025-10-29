import { useState , useEffect, useRef} from "react";

const Counter = () => {

    const [time, setTime] = useState(0)
    const [isRunning, setIsRunning] = useState(false)
    const currentRef = useRef(null);

useEffect(() => {
 if(isRunning) {
   
    currentRef.current = setInterval(() => {
        setTime((prev) => prev + 1)
    },1000)
 }   
 return ()=> clearInterval(currentRef.current)
},[isRunning])

function handleStart() {
    setIsRunning(true)
}
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",   
        justifyContent: "center",  
        alignItems: "center",      
        
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Current Time: {time}</h2>
      <div>
        <button onClick={() => setIsRunning(true)}>Start</button>
        <button onClick={()=> setIsRunning(false)}>Pause</button>
        <button onClick={() => {setIsRunning(false); setTime(0)}}>Stop</button>
      </div>
    </div>
  );
};

export default Counter;
