import React, { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  // Register
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://backend-new-6ig7.onrender.com/register", { email, password });
      setMsg(res.data);
    } catch (err) {
      setMsg("Error: " + err.message);
    }
  };

  // Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://backend-new-6ig7.onrender.com/login", { email, password });
      setMsg(res.data);
    } catch (err) {
      setMsg("Error: " + err.message);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>MERN Auth Demo</h2>
      
      <form>
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
        /><br/><br/>
        
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        /><br/><br/>
        
        <button onClick={handleRegister}>Register</button>
        <button onClick={handleLogin} style={{ marginLeft: "10px" }}>Login</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}

export default App;
