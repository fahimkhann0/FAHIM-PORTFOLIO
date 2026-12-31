import { useEffect, useRef, useState } from "react";
import "./hacker.css";
import startEffect from "./effects";
import blast from "./blast";

const skills = ["Python", "Java", "C", "C#", "HTML", "CSS", "Javascript", "React", "MySQL", "Laravel", "PHP", "Advanced Excel"];
const commands = {
  help: ["Commands: about, skills, projects, contact, hack, gravity, antigravity, destruct, clear, exit"],
  about: ["Fahim Khan | 18 Years Old | IT student, Mumbai"],
  skills: [skills.join(" | ")],
  projects: ["> Gym Management Website", "> Personal Advance Portfolio", "> React To-Do List", "> Library Management System", "> Calculator App", "> Flight Ticket Booking Website", "> Weather API"],
  contact: ["Email: fahimkhan5920@gmail.com"],
  hack: ["Connecting to server...", "Scanning ports... 22, 80, 443 OPEN", "Firewall  [#######.............] 35%", "Password  [#############.......] 65%", "Download  [####################] 100%", "ACCESS GRANTED"],
  gravity: ["Gravity ON. Grab the balls and throw them!"],
  antigravity: ["Gravity reversed!"],
  destruct: ["WARNING: SELF DESTRUCT STARTED", "Just kidding :)"],
};
const boot = ["Booting FahimOS...", "Loading skills... OK", "Loading projects... OK", "Welcome! Type 'help' or tap a button."];
const fx = { hack: "matrix", gravity: "gravity", antigravity: "antigravity", destruct: "destruct" };

export default function HackerMode({ onExit }) {
  const [lines, setLines] = useState([]);
  const [queue, setQueue] = useState(boot);
  const [text, setText] = useState("");
  const [effect, setEffect] = useState("none");
  const canvasRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (!queue.length) return;
    const t = setTimeout(() => {
      setLines((l) => [...l, queue[0]]);
      setQueue(queue.slice(1));
    }, 250);
    return () => clearTimeout(t);
  }, [queue]);

  useEffect(() => {
    endRef.current.scrollIntoView();
  }, [lines]);

  useEffect(() => startEffect(canvasRef.current, effect, skills), [effect]);

  useEffect(() => {
    if (effect === "destruct")
      return blast(canvasRef.current.parentElement, () => setEffect("none"));
  }, [effect]);

  function run(input) {
    const cmd = input.trim().toLowerCase();
    setText("");
    if (!cmd) return;
    if (cmd === "exit") return onExit();
    if (cmd === "clear") { setLines([]); setQueue([]); setEffect("none"); return; }
    setEffect(fx[cmd] || "none");
    setQueue((q) => [...q, "$ " + cmd, ...(commands[cmd] || ["Command not found. Type 'help'."])]);
  }

  return (
    <div className="hacker">
      <canvas ref={canvasRef} />
      <div className="screen">
        {lines.map((l, i) => <p key={i}>{l}</p>)}
        <div ref={endRef} />
      </div>
      <div className="bar">
        <div className="chips">
          {["about", "skills", "projects", "contact", "hack", "gravity", "antigravity", "destruct", "exit"].map((c) => (
            <button key={c} onClick={() => run(c)}>{c}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); run(text); }}>
          <span>$</span>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="type a command" autoFocus />
        </form>
      </div>
    </div>
  );
}