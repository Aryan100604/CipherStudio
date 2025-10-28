import React from "react";

function Preview() {
  return (
    <div className="preview">
      <h3>Live Preview</h3>
      <iframe
        title="preview"
        style={{
          width: "100%",
          height: "90%",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      />
    </div>
  );
}

export default Preview;
