import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // connection with Django backend
    const response = await fetch("http://127.0.0.1:8000/api/save/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username })
    });

    const data = await response.json();
    setMessage(data.message || data.error);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>React → Django Demo</h1>

      <form onSubmit={handleSubmit}>
        <input 
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default App;
