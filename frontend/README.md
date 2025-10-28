🧠 CipherStudio

CipherStudio is a browser-based React IDE that allows users to create, edit, and preview React projects directly in the browser.
It uses React (Vite) for a fast, modular frontend and Sandpack (from CodeSandbox) to run code in real-time — with no need for an external compiler or backend (yet).

🚧 Current Project Status

✅ Frontend setup in progress
🚫 Backend not yet added
⚙️ Basic structure, components, and routing being built

At this stage, the app:

Has a React frontend created using Vite.

Is organized with clear folder structure for scalability.

Includes basic components setup: FileExplorer, CodeEditor, and Preview.

Uses Sandpack for live React code editing.

Uses Tailwind CSS for styling (if you added it).

🛠️ Tech Stack (So Far)
Layer Technology
Frontend React + Vite
Editor Engine Sandpack (CodeSandbox)
Styling Tailwind CSS
State Management React Hooks (useState, useEffect)
Build Tool Vite
🧱 Folder Structure (Current)
cipherstudio/
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── FileExplorer.jsx
│ │ │ ├── CodeEditor.jsx
│ │ │ └── Preview.jsx
│ │ ├── utils/ # (for helper functions)
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── package.json
│ ├── index.html
│ └── vite.config.js
│
└── backend/ (to be added later)

⚙️ Setup and Run (Current Version)
1️⃣ Navigate to the frontend folder
cd cipherstudio/frontend

2️⃣ Install dependencies
npm install

3️⃣ Run the app
npm run dev

Then open 👉 http://localhost:5173

🧩 Features Implemented (So Far)

✅ React project initialized using Vite
✅ Components folder created
✅ Basic layout planned:

Left: File Explorer

Center: Code Editor

Right: Live Preview

✅ Folder structure ready for backend integration
✅ Ready to connect Sandpack for live React editing

🔮 Next Steps

Add Sandpack and integrate live code preview.

Build File Management System (add/delete files).

Implement localStorage persistence.

Set up backend (Node.js + Express) for project saving.

Connect backend to MongoDB for cloud storage.

👨‍💻 Author

Aryan Roy
🚀 Passionate about building educational and developer tools.
