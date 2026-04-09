import React from "react";
import Calendar from "./Calendar";
import Notes from "./Notes";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="left">
        <img
  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
  alt="mountain lake"
  className="bg-image"
/>
      </div>

      <div className="right">
        <Calendar />
        <Notes />
      </div>
    </div>
  );
}

export default App;
