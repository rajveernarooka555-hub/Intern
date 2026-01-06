import { useEffect, useState } from "react";
import Message from "./Message";
export default function App () {
    const [advice, setAdvice] = useState('');
    const [count, setCount] = useState(0);
    console.log("Initial render");
    async function getAdvice () {
        const res = await fetch('https://api.freeapi.app/api/v1/public/quotes/quote/random');
        const data = await res.json();
        //console.log(data);
        setAdvice(data.data.content);
        setCount((prevCount) => prevCount + 1);
        console.log(count);
        console.log("Render");
    }
    greet();
    useEffect(() => {
        getAdvice();
        function greetEffect() {
            console.log("Hello Rajveer");
        }
        greetEffect();
    }, []);
    return ( 
        //Fragment
    <div> 
        <h1>Welcome Rajveer, how we can help you !</h1>
        <h2>{advice}</h2>
        <button onClick={getAdvice}>Get Advice</button>
        <Message count={count} />
    </div>
);
}