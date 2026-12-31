import Projects from "./Projects";

const skills = {
  Programming: "Python, Java, C, JavaScript",
  Web: "HTML, CSS, React.js",
  Database: "SQL, MySQL",
  Other: "Basic DSA with Python, Excel",
  "Soft Skills": "Problem Solving, Quick Learner, Communication, Time Management, Self-Learning, Analytical Thinking",
};

export default function Sections() {
  return (
    <>
      <section>
        <h3>About</h3>
        <p>I'm someone who enjoys learning new things and exploring different possibilities. I'm 18Years Old, currently Unemployed,
          and desperately waiting for my corporate majdoor era to begin."<br></br>
          I'm full of CURIOSITY. I enjoy figuring things out, experimenting with new ideas, and occasionally learning things the hard way.
        </p>
      </section>
      <section>
        <h3>Skills</h3>
        <div className="grid">
          {Object.entries(skills).map(([k, v]) => (
            <div className="card" key={k}><b>{k}</b><p>{v}</p></div>
          ))}
        </div>
      </section>
      <Projects />
      <section>
        <h3>Education</h3>
        <p>B.Sc. Information Technology, Jai Hind College (Second Year)</p>
      </section>
      <section>
        <h3>Contact</h3>
        <a href="mailto:fahimkhan5920@gmail.com">fahimkhan5920@gmail.com</a>
        <br />
        <a href="https://instagram.com/fahxm0" target="_blank" rel="noreferrer">@fahxm0</a>
      </section>
    </>
  );
}