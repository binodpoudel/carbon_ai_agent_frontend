import React, { useRef, useState } from "react";

/**
 * Dropzone - Drag & drop or click to upload files.
 * Prevents default browser behavior.
 * @param {function(FileList):void} onFiles - Callback with files
 * @param {boolean} disabled - If true, disables interaction
 */
export default function Dropzone({ onFiles, disabled }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  // Open file dialog on click
  const handleClick = () => {
    if (!disabled && fileInputRef.current) fileInputRef.current.click();
  };

  // Handle files from drop or file dialog
  const handleFiles = files => {
    if (!disabled && files && files.length > 0) {
      onFiles(files);
    }
  };

  // Drag events for visual feedback
  const onDragEnter = e => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setDragActive(true);
  };
  const onDragLeave = e => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setDragActive(false);
  };
  const onDragOver = e => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setDragActive(true);
  };
  const onDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (!disabled) handleFiles(e.dataTransfer.files);
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg px-4 py-10 text-center cursor-pointer transition
        ${dragActive ? "bg-green-100 border-green-500 shadow-lg" : "bg-green-50 border-green-400"}
        ${disabled ? "opacity-60 cursor-not-allowed" : "hover:bg-green-100"}
      `}
      tabIndex={0}
      aria-label="Upload your files"
      onClick={handleClick}
      onDragEnter={onDragEnter}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onKeyDown={e => { if ((e.key === "Enter" || e.key === " ") && !disabled) handleClick(); }}
      style={{ outline: dragActive ? "2px solid #22c55e" : "none", userSelect: "none" }}
    >
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        disabled={disabled}
        onChange={e => handleFiles(e.target.files)}
        aria-label="File input"
      />
      <div>
        <strong>Drag & drop files here</strong>, or <span className="underline">click to select</span>
        <div className="text-xs text-green-600 opacity-80 mt-2">Accepted: PDF, DOCX, PNG, JPG, CSV...</div>
      </div>
    </div>
  );
}