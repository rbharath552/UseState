import { useState } from "react";

function TextInput() {
  const [text, setText] = useState("");

  return (
    <div className="p-4">
      <input
        className="border p-2"
        placeholder="Type..."
        onChange={(e) => setText(e.target.value)}
      />

      <p className="mt-2">{text}</p>
    </div>
  );
}
export default TextInput