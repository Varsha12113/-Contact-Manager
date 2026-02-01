import React, { useRef } from "react";
import "./ImportExport.css";
import { FaDownload } from "react-icons/fa";
import { FaUpload } from "react-icons/fa";

export default function ImportExport({ onImport, onExport }) {
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        onImport(parsed);
      } catch (err) {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="import-export">
      <button className="btn btn-success" onClick={onExport}>
  <FaDownload style={{ marginRight: "6px" }} />
  Export
</button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json"
        style={{ display: "none" }}
        onChange={handleFile}
      />
     <button
  className="btn btn-primary"
  onClick={() => fileRef.current && fileRef.current.click()}
>
  <FaUpload style={{ marginRight: "6px" }} />
  Import
</button>
    </div>
  );
}
