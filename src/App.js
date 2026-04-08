import React, { useState } from "react";
import "./App.css";

function App() {
  const [lists, setLists] = useState([]);
  const [activeListId, setActiveListId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newTaskText, setNewTaskText] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  const activeList = lists.find((l) => l.id === activeListId);

  // ➕ Create new list
  const addList = () => {
    const newList = {
      id: Date.now(),
      title: `List ${lists.length + 1}`,
      tasks: [],
    };
    setLists([...lists, newList]);
    setActiveListId(newList.id);
  };

  // ➕ Add or Edit Task
  const addTask = () => {
    if (!newTaskText.trim()) {
      setShowModal(false);
      setEditingTaskId(null);
      return;
    }

    const updatedLists = lists.map((list) => {
      if (list.id === activeListId) {
        if (editingTaskId) {
          return {
            ...list,
            tasks: list.tasks.map((task) =>
              task.id === editingTaskId
                ? { ...task, text: newTaskText }
                : task
            ),
          };
        }

        return {
          ...list,
          tasks: [...list.tasks, { id: Date.now(), text: newTaskText }],
        };
      }
      return list;
    });

    setLists(updatedLists);
    setNewTaskText("");
    setEditingTaskId(null);
    setShowModal(false);
  };

  // 🗑️ Delete Task
  const deleteTask = (taskId) => {
    const updatedLists = lists.map((list) => {
      if (list.id === activeListId) {
        return {
          ...list,
          tasks: list.tasks.filter((task) => task.id !== taskId),
        };
      }
      return list;
    });

    setLists(updatedLists);
  };

  // ➕ Handle add button click
  const handleAddClick = () => {
    if (!activeListId) {
      setShowWarning(true);

      // auto-hide after 2 sec
      setTimeout(() => {
        setShowWarning(false);
      }, 2000);

      return;
    }

    setShowModal(true);
  };

  return (
    <div className="app">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>Previous Notes</h2>

        <button className="new-list-btn" onClick={addList}>
          + New List
        </button>

        {lists.map((list) => (
          <div
            key={list.id}
            className={`list-item ${
              list.id === activeListId ? "active" : ""
            }`}
            onClick={() => setActiveListId(list.id)}
          >
            {list.title}
          </div>
        ))}

        <p className="helper-text">
          please start by making a new list, click new list button to get started
        </p>
      </div>

      {/* Main */}
      <div className="main">
        <h1>TO-DO TODAY</h1>

        {activeList ? (
          <div className="task-list">
            {activeList.tasks.map((task) => (
              <div className="task" key={task.id}>
                <span>{task.text}</span>

                <div className="actions">
                  <button
                    onClick={() => {
                      setNewTaskText(task.text);
                      setEditingTaskId(task.id);
                      setShowModal(true);
                    }}
                  >
                    ✏️
                  </button>

                  <button onClick={() => deleteTask(task.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Select or create a list</p>
        )}

        <button className="add-btn" onClick={handleAddClick}>
          +
        </button>

        {/* ⚠️ Warning bubble */}
        {showWarning && (
          <div className="warning-bubble">
            please create new list to start adding todos
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="modal"
          onClick={() => {
            if (newTaskText.trim()) {
              addTask();
            } else {
              setShowModal(false);
              setEditingTaskId(null);
            }
          }}
        >
          <div
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              autoFocus
              placeholder="Type your task..."
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTask();
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;