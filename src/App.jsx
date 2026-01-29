import { useSelector, useDispatch } from "react-redux";
import "./App.css"
import {
  increment,
  decrement,
  reset,
  setStep,
  incrementByAmount,
  decrementByAmount
} from "./features/counter/counterSlice.js";
import { useState } from "react";

function App() {
  const [userValue, setUserValue] = useState();
  const count = useSelector((state) => state.counter.value);
  const step = useSelector((state) => state.counter.step);
  const dispatch = useDispatch();

  return (
    <div className="app-container">
  <h1>Redux Counter</h1>

  <div className="counter-value">{count}</div>

  <div className="step-value">Current Step: {step}</div>

  <input
    type="number"
    className="input-box"
    placeholder="Enter number to change counter"
    value={userValue}
    onChange={(e) => setUserValue(Number(e.target.value))}
  />

  <div className="button-group">
    <button onClick={() => dispatch(incrementByAmount(userValue))}>
      + Amount
    </button>
    <button onClick={() => dispatch(decrementByAmount(userValue))}>
      - Amount
    </button>
  </div>

  <div className="button-group">
    <button onClick={() => dispatch(increment())}>+</button>
    <button onClick={() => dispatch(decrement())}>-</button>
  </div>

  <div className="button-group">
    <button
      className="secondary"
      onClick={() => dispatch(setStep(1))}
    >
      Step 1
    </button>
    <button
      className="secondary"
      onClick={() => dispatch(setStep(5))}
    >
      Step 5
    </button>
    <button
      className="secondary"
      onClick={() => dispatch(setStep(10))}
    >
      Step 10
    </button>
    <button
      className="danger"
      onClick={() => dispatch(reset())}
    >
      Reset
    </button>
  </div>
</div>
);
}

export default App;
