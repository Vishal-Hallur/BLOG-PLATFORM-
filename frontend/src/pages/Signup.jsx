import { useState } from "react";
import API from "../services/api";

function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/signup", form);
      alert(res.data.message);
    } catch (err) {
      console.log("FULL ERROR:", err); // 👈 VERY IMPORTANT
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input name="username" placeholder="Username" onChange={handleChange} />
        <br />

        <input name="email" placeholder="Email" onChange={handleChange} />
        <br />

        <input name="password" placeholder="Password" onChange={handleChange} />
        <br />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default Signup;