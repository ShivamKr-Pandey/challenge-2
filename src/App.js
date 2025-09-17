import "./App.css";
import React from "react";
import { useState } from "react";

function App() {
  return <Counter />;
}

function Counter() {
  // Step Counter
  const [count, setCount] = useState(1);
  // Date Counter
  const [date, setDate] = useState(0);
  const step = 1;

  function stepIncrement() {
    setCount((count) => count + step);
  }

  function stepDecrement() {
    if (count > 1) {
      setCount((count) => count - step);
    } else {
      setCount(1);
    }
  }

  function dateIncrement() {
    setDate((date) => date + count);
    addDays();
  }

  function dateDecrement() {
    if (date >= count) {
      setDate((date) => date - count);
    }
    addDays();
  }

  function addDays() {
    const today = new Date();
    let currentDate = today.getDate();
    let newDate = currentDate + date;

    today.setDate(newDate);

    const options = { year: "numeric", month: "short", day: "numeric" };
    const formattedDate = new Intl.DateTimeFormat("en-US", options).format(
      today
    );
    return formattedDate;
  }

  return (
    <div
      style={{
        textAlign: "center",
        maxWidth: "400px",
        margin: "0 auto",
        padding: "20px 0",
      }}
    >
      {/* Step Counter */}
      <div className="step_counter">
        <button onClick={stepDecrement}>-</button>
        <span>step</span>&nbsp;
        <span>{count}</span>
        <button onClick={stepIncrement}>+</button>
      </div>

      {/* Date Counter */}
      <div className="date_counter">
        <button onClick={dateDecrement}>-</button>
        <span>counter</span>&nbsp;
        <span>{date}</span>
        <button onClick={dateIncrement}>+</button>
      </div>

      {/* Display Date */}
      <div className="display_date">
        <h3>
          {date} days from now is {addDays()}.
        </h3>
      </div>
    </div>
  );
}

export default App;
