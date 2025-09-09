import React, { useRef } from "react";
import CanvasDraw from "react-canvas-draw";

function App() {
  const canvasRef = useRef(null);

  const handleSave = () => {
    const saveData = canvasRef.current.getSaveData();
    localStorage.setItem("drawing", saveData);
    alert("Drawing saved!");
  };

  const handleLoad = () => {
    const saved = localStorage.getItem("drawing");
    if (saved) {
      canvasRef.current.loadSaveData(saved, true);
    } else {
      alert("No drawing found!");
    }
  };

  const handleClear = () => {
    canvasRef.current.clear();
  };

  const handleUndo = () => {
    canvasRef.current.undo();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>📝 Handwritten Demo with react-canvas-draw</h2>
      <CanvasDraw
        ref={canvasRef}
        brushColor="#000"
        brushRadius={2}
        lazyRadius={0}
        canvasWidth={1440}
        canvasHeight={670}
      />
      <div style={{ marginTop: "10px" }}>
        <button onClick={handleSave}>💾 Save</button>
        <button onClick={handleLoad}>📂 Load</button>
        <button onClick={handleUndo}>↩️ Undo</button>
        <button onClick={handleClear}>🗑️ Clear</button>
      </div>
    </div>
  );
}

export default App;
