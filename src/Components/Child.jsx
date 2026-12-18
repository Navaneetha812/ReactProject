import React from 'react'

function Child() {
    console.log("child");
  return (
    <div>
      <h1>I am from Child file</h1>
    </div>
  )
}

export default React.memo(Child);
