import { useState } from "react";

function Student() {
  const [student, setStudent] = useState({
    name: "Arun",
    marks: 50,
    result: ""
  });

  const check = () => {
    const res = student.marks >= 40 ? "Pass" : "Fail";
    setStudent({ ...student, result: res });
  };

  return (
    <div className="p-4">
      <p>{student.name}</p>
      <button className="bg-blue-500 text-white px-3 py-1" onClick={check}>
        Check Result
      </button>

      <p>{student.result}</p>
    </div>
  );
}
export default Student