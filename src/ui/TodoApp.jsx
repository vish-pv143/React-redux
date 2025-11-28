import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, deleteTask } from "../store/slices/todoSlice";

export default function TodoApp() {
  const [text, setText] = useState("");
  const tasks = useSelector(s => s.todo.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTask(text));
    setText("");
  };

  return (
    <div className="card">
      <div className="todo-input">
        <input
          value={text}
          placeholder="Enter task"
          onChange={e => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="list">
        {tasks.map(t => (
          <li key={t.id} className="item-row">
            <span>{t.text}</span>
            <button className="delete" onClick={() => dispatch(deleteTask(t.id))}>
              X
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && <p className="empty">No tasks yet.</p>}
    </div>
  );
}
