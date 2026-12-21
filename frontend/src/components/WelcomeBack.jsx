import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function WelcomeBack() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onLogin = async (e) => {
    try {
      e.preventDefault();
      if (email === "") return setError("Email is required");
      if (password === "") return setError("Password is required");
      const res = await axios.post("https://fullstack-coding.onrender.com/users/login", {
        name,
        email,
        password,
      });
      localStorage.setItem("token", res.data);
      navigate("/user");
      setEmail("");
      setPassword("");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>{name}</p>
      <form onSubmit={onLogin}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default WelcomeBack;