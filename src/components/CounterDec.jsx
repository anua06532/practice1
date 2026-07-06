import { useState } from 'react';

function Decrement() {
    const [count, setCount] = useState(100)
    return (
        <>
            <h1>Counter</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count - 1)}>
                Decrement
            </button>
        </>
    );
}

export default Decrement;

