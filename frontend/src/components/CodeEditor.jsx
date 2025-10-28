// src/components/CodeEditor.jsx
import React from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

function CodeEditor({ files, activeFile }) {
  return (
    <div className="code-editor">
      <Sandpack
        template="react"
        theme="light"
        files={files}
        options={{
          showTabs: true,
          activeFile,
          showConsoleButton: true,
          editorHeight: 500,
        }}
      />
    </div>
  );
}

export default CodeEditor;
