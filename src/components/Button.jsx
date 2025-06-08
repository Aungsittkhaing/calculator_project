import React from "react";
import "./Button.css";
const Button = ({ eventHandler }) => {
  return (
    <div className="buttonContainer">
      <div className="btn-group">
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          C
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          (
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          )
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          Back
        </button>
      </div>
      <div className="btn-group">
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          7
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          8
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          9
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          +
        </button>
      </div>
      <div className="btn-group">
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          4
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          5
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          6
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          -
        </button>
      </div>
      <div className="btn-group">
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          1
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          2
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          3
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          *
        </button>
      </div>
      <div className="btn-group">
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          .
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          0
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          00
        </button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          /
        </button>
      </div>
      <div className="btn-group">
        <button className="btn btn-long">Calculator</button>
        <button
          className="btn"
          onClick={(event) => eventHandler(event.target.innerText)}
        >
          =
        </button>
      </div>
    </div>
  );
};

export default Button;
