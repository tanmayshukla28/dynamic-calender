import React from "react";
import Calendar from "./Calendar";
import Notes from "./Notes";
import "./App.css";

function App() {
  return (
    <div className="container">
      <div className="left">
        <img
  src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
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