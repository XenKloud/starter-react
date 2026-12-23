import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="wrap">
      <header><b>My React app</b></header>
      <section className="hero"><h1>React and Vite, live in a minute.</h1><p>Edit src/App.jsx, push to GitHub, and it's live.</p></section>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
      <footer>Built with React and Vite, deployed on Xenkloud.</footer>
    </div>
  );
}
