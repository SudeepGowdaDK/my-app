import { useEffect, useState } from "react";

function Greeting() {
    
        let [count, setCount] = useState(0)
        useEffect(() => {
            setTimeout(() => {
                setCount(count+1);
                
            }, );
        })
        const inc = () => {
            setCount(count+1);
        }
        const dec = () => {
            setCount(count-1);
        }
        const reset = () => {
            count = 0;
            setCount(count);
        }

         return(
            <div>
                <h1>This is count: {count}</h1>
            
                <button onClick={inc}>Increment</button>
                <button onClick={dec}>Decrement</button>
                <button onClick={reset}>Reset</button>
            </div>

        )
      
    
}
export default Greeting;