import { useState } from "react";

function Skills() {
  const [skills, setSkills] = useState(["HTML", "CSS"]);

  return (
    <div className="p-4">
      {skills.map((s, i) => (
        <p key={i}>{s}</p>
      ))}

      <button
        className="bg-blue-500 text-white px-3 py-1 mt-2"
        onClick={() => setSkills([...skills, "JavaScript"])}
      >
        Add Skill
      </button>
    </div>
  );
}
export default Skills