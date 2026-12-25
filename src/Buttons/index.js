import React from "react";
import "./style.css";

const Buttons = ({ tasks, hideDoneTasks }) => (

  <div className="buttons">
    {tasks.length > 0 && (
      <>
        <button className="buttons__button">
          {tasks.length === 0 ? "style=\"display:none\"" : ""}
          {hideDoneTasks ? "Pokaż" : "Ukryj"} ukończone
        </button>
        <button
          className="buttons__button"
          disabled={tasks.every(({ done }) => done)}
        >
          {tasks.length === 0 ? "style=\"display:none\"" : ""}
          Ukończ wszystkie
        </button>
      </>
    )}
  </div>
);


export default Buttons;