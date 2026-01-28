import React, { useState } from 'react';

const Bai2 = () => {
    const [count, setCount] = useState(0);
    const increase = (value) => {
        setCount(count + value);
    }
    const decrease = (value) => {
        setCount(count - value);
    }
    const reset = () => {
        setCount(0);
    }
    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => increase(1)}>+1</button>
            <button onClick={() => decrease(1)}>-1</button>
            <button onClick={reset}>Reset</button>
            <button onClick={() => increase(5)}>+5</button>
            <button onClick={() => decrease(5)}>-5</button>
            {count >= 10 && <p>Good job!</p>}
        </div>
    )
}

export default Bai2;