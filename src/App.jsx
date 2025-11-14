import React from 'react'

function App  () {
  const isLogeIn = true;
  return (
    <div>
    {isLogeIn ? "Wellcome" : "Please log in"}
    </div>
  );
}

export default App