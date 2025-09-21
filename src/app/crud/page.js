"use client";
import { useState, useEffect } from "react";

export default function CrudPage() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  // Load items
  useEffect(() => {
    fetch("/api/items")
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  // Add
  const addItem = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const newItem = await res.json();
    setItems([...items, newItem]);
    setText("");
  };

  // Delete
  const deleteItem = async (id) => {
    await fetch(`/api/items?id=${id}`, { method: "DELETE" });
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Simple CRUD</h1>
      <form onSubmit={addItem}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter item"
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {items.map(item => (
          <li key={item.id}>
            {item.text}{" "}
            <button onClick={() => deleteItem(item.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
