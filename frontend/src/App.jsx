
import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState(null);

  async function submit() {
    const res = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama3",
        prompt: input,
        stream: false
      })
    });

    const data = await res.json();
    const parsed = JSON.parse(data.response);
    setOutput(parsed);

    await fetch("http://localhost:3001/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed)
    });
  }

  return (
    <div style={{ padding: 40 }}>
      <h2>Jira Ollama AI</h2>
      <textarea rows={6} style={{ width: "100%" }}
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <br /><br />
      <button onClick={submit}>Send</button>
      {output && <pre>{JSON.stringify(output, null, 2)}</pre>}
    </div>
  );
}
