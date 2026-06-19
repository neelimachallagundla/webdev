import { useState } from "react";

export default function Signup(){

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "student",
    skills: ""
  });

  const handleChange = (e)=>{
    setForm({...form, [e.target.name]: e.target.value});
  };

  const signup = async ()=>{
    const user = {
      ...form,
      skills: form.skills.split(",")
    };

    await fetch("http://localhost:5000/signup",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify(user)
    });

    alert("User Created!");
  };

  return (
    <div className="card p-4 bg-dark text-white">
      <h4>Signup</h4>

      <input name="name" onChange={handleChange} placeholder="Name" className="form-control mb-1"/>
      <input name="email" onChange={handleChange} placeholder="Email" className="form-control mb-1"/>
      <input name="skills" onChange={handleChange} placeholder="Skills (react,node)" className="form-control mb-1"/>

      <select name="role" onChange={handleChange} className="form-control mb-2">
        <option value="student">Student</option>
        <option value="recruiter">Recruiter</option>
      </select>

      <button onClick={signup} className="btn btn-primary">
        Create Account
      </button>
    </div>
  );
}