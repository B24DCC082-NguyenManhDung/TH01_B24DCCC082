import React, { useState } from "react";


function Welcome(props) {
  return <h2>Hello, {props.message}!</h2>;
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Demo ReactJS</h1>

      <Welcome message="xinchao" />

      <p>Bạn đã bấm {count} lần</p>
      <button onClick={() => setCount(count + 1)}>Bấm</button>
    </div>
  );
}

export default App;
