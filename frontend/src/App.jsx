// src/App.jsx
import React, { useState, useEffect } from "react";
import "./styles/app.css";
import FileExplorer from "./components/FileExplorer";
import CodeEditor from "./components/CodeEditor";

function App() {
  const projectId = "cipherstudio_project"; // static for now, can be dynamic later

  const defaultFiles = {
    "/App.js": {
      code: `export default function App() {
  return <h1>Hello from CipherStudio!</h1>;
}`,
    },
    "/index.js": {
      code: `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);`,
    },
  };

  const [files, setFiles] = useState(defaultFiles);
  const [activeFile, setActiveFile] = useState("/App.js");

  // 🧩 Load saved project from localStorage on mount
  useEffect(() => {
    const savedProject = localStorage.getItem(projectId);
    if (savedProject) {
      const { savedFiles, savedActiveFile } = JSON.parse(savedProject);
      setFiles(savedFiles);
      setActiveFile(savedActiveFile);
    }
  }, []);

  // 💾 Save project to localStorage whenever files or activeFile change
  useEffect(() => {
    localStorage.setItem(
      projectId,
      JSON.stringify({ savedFiles: files, savedActiveFile: activeFile })
    );
  }, [files, activeFile]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>CipherStudio IDE</h1>
        <p>Browser-based React IDE with live preview</p>
        <button
          onClick={() => {
            localStorage.removeItem(projectId);
            setFiles(defaultFiles);
            setActiveFile("/App.js");
          }}
          style={{
            marginLeft: "20px",
            padding: "5px 10px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          New Project
        </button>
      </header>

      <div className="main-layout">
        <FileExplorer
          files={files}
          setFiles={setFiles}
          activeFile={activeFile}
          setActiveFile={setActiveFile}
        />
        <CodeEditor files={files} activeFile={activeFile} />
      </div>
    </div>
  );
}

export default App;
