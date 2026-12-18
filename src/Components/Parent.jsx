import React from 'react'
import { useState } from 'react';
import Child from './Child';

function Parent() {
    const [a, setA] = useState(2010);
  return (
    <div>
        <h2>
            <button onClick={() => setA(a - 1)}>-</button>{a}
            <button onClick={() => setA(a + 1)}>+</button>
        </h2><Child/>
    </div>
  )
}

export default Parent
