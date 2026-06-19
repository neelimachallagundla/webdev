import { useState } from "react";

export default function StudentList(){

  const [students, setStudents] = useState([]);

  const recruiterSkills = ["react","node"]; // demo

  const matchScore = (studentSkills)=>{
    let match = studentSkills.filter(s => recruiterSkills.includes(s));
    return Math.round((match.length / recruiterSkills.length) * 100);
  };

  const loadStudents = async ()=>{
    const res = await fetch("http://localhost:5000/students");
    const data = await res.json();
    setStudents(data);
  };

  return (
    <div className="mt-4">
      <button onClick={loadStudents} className="btn btn-success mb-3">
        View Candidates
      </button>

      {students.map((s, index)=>(
        <div key={index} className="card p-3 mb-2 bg-light text-dark">
          <h5>{s.name}</h5>
          <p>{s.skills.join(", ")}</p>
          <strong>Match: {matchScore(s.skills)}%</strong>
        </div>
      ))}
    </div>
  );
}