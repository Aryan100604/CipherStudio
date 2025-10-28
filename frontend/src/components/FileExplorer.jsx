// src/components/FileExplorer.jsx
import React, { useState } from "react";

function FileExplorer({ files, setFiles, activeFile, setActiveFile }) {
  const [newFileName, setNewFileName] = useState("");

  const handleAddFile = () => {
    if (!newFileName.endsWith(".js")) {
      alert("File name must end with .js");
      return;
    }
    if (files[newFileName]) {
      alert("File already exists");
      return;
    }
    setFiles({
      ...files,
      [newFileName]: { code: `// New file: ${newFileName}` },
    });
    setNewFileName("");
  };

  const handleDeleteFile = (name) => {
    const updatedFiles = { ...files };
    delete updatedFiles[name];
    setFiles(updatedFiles);
  };

  return (
    <div className="file-explorer">
      <h3>Files</h3>
      <ul>
        {Object.keys(files).map((name) => (
          <li
            key={name}
            onClick={() => setActiveFile(name)}
            style={{
              cursor: "pointer",
              fontWeight: activeFile === name ? "bold" : "normal",
              color: activeFile === name ? "#007bff" : "#000",
            }}
          >
            {name}{" "}
            <button
              onClick={() => handleDeleteFile(name)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          value={newFileName}
          onChange={(e) => setNewFileName(e.target.value)}
          placeholder="e.g. utils.js"
          style={{ width: "70%" }}
        />
        <button onClick={handleAddFile}>Add</button>
      </div>
    </div>
  );
}

export default FileExplorer;
