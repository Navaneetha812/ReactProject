import React, { useMemo } from 'react'
import { useState } from 'react';

function Memorization() {

    const [a, setA] = useState(2010);
    const [b, setB] = useState(113);
    let result = useMemo(()=> (
        a*b
    ),[a,b]);
    return (
        <div>
            <h2>
                <button onClick={() => setA(a - 1)}>-</button>{a}
                <button onClick={() => setA(a + 1)}>+</button>
            </h2>

            <h2>
                <button onClick={() => setB(b - 1)}>-</button>{b}
                <button onClick={() => setB(b + 1)}>+</button>
            </h2>
            <p>The product of a and b is {result}</p>

        </div>
    );
}


export default Memorization;
