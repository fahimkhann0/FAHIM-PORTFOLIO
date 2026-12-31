import { useState } from "react";
import "./projects.css";

const projects = [
  ["Gym Management Website", "React.js, JavaScript, CSS", [
    "Designed a website concept that helps gym owners handle gym management through one interface",
    "Built the user interface in React.js using reusable, component-based structure",
    "Styled with CSS to keep the layout clean and easy to use",
  ]],
  ["Personal Portfolio", "HTML, CSS, JavaScript", [
    "Created a personal website that presents my profile, skills and projects in one place",
    "Built the structure and styling from scratch with HTML and CSS",
    "Used JavaScript to make the page interactive for visitors",
  ]],
  ["React To-Do List", "React.js, JavaScript", [
    "Built a task manager where users can add, edit and delete tasks",
    "Tasks can be marked as complete to track progress at a glance",
    "Practised core React concepts while handling the changing task list",
  ]],
  ["Library Management System", "MySQL", [
    "Created the database tables for managing library data",
    "Performed Create, Read, Update and Delete (CRUD) operations on records",
    "Practised writing SQL queries to fetch and manage the stored data",
  ]],
  ["Advanced Calculator", "Python, Tkinter", [
    "Developed a desktop calculator application with a graphical interface in Tkinter",
    "Handles arithmetic operations along with more advanced calculations",
    "Used Python functions and event handling to respond to button clicks",
  ]],
];

export default function Projects() {
  const [open, setOpen] = useState(null);

  return (
    <section>
      <h3>Projects</h3>
      <div className="plist">
        {projects.map(([name, tech, points], i) => (
          <div className={open === i ? "card project open" : "card project"} key={name}>
            <div className="phead" onClick={() => setOpen(open === i ? null : i)}>
              <span className="arrow">&gt;</span>
              <div>
                <b>{name}</b>
                <br />
                <small>{tech}</small>
              </div>
            </div>
            <div className="pbody">
              <ul>
                {points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}