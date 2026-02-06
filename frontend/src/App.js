import React, { useState, useEffect } from "react";
import axios from "axios";
import './App.css'
function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/todos")
      .then((res) => setTodos(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleadd = () => {
    if (!input.trim()) return;

    axios
      .post("http://localhost:5000/api/todos", { text: input })
      .then((res) => {
        setTodos([...todos, res.data]);
        setInput("");
      });
  };

  const edit = (id, text) => {
    setEditingId(id);
    setInput(text);
  };

  const handleupdate = () => {
    axios
      .put(`http://localhost:5000/api/todos/${editingId}`, { text: input })
      .then((res) => {
        setTodos(todos.map((t) => (t._id === editingId ? res.data : t)));
        setEditingId(null);
        setInput("");     
      });
  };

  const handledelete = (id) => {
    axios
      .delete(`http://localhost:5000/api/todos/${id}`)
      .then(() => {
        setTodos(todos.filter((t) => t._id !== id));
      });
  };

  return (
    <div className="container">
    <div className="box">
      <h1>Todo List</h1>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {editingId ? (
        <button onClick={handleupdate}>Update</button>
      ) : (
        <button onClick={handleadd}>Add</button>
      )}

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.text}
            <button onClick={() => edit(todo._id, todo.text)}>Edit</button>
            <button onClick={() => handledelete(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
      {todos.length === 0 && <p>No task available</p>}
    </div>
    
  
    </div>
  );
}

export default App;


