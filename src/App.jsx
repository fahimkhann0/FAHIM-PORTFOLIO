import { useEffect, useState } from "react";
import Sections from "./Sections";
import HackerMode from "./HackerMode";


const roles = ["Web Developer", "Java Programmer", "Front-End Developer", "Data Analyst"];

export default function App() {
  const [i, setI] = useState(0);
  const [hacker, setHacker] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2000);
    return () => clearInterval(t);
  }, []);

    if (hacker) return <HackerMode onExit={() => setHacker(false)} />;

  return (
    <>
      <main className="hero">
        <div>
          <p className="tag">● Welcome to my Portfolio.</p>
          <h1>Hi, I'm Fahim Khan.</h1>
          <h2 key={i} className="role">{roles[i]}</h2>
          <p>B.Sc. IT student from Mumbai.</p>
          <button onClick={() => setHacker(true)}>Enter Hacker Mode</button>        </div>
        <img src="/photo.png" alt="Fahim Khan" />
      </main>
      <Sections />
    </>
  );
}