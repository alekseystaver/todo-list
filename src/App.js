import './App.css';
import React from 'react';

function App() {
  const [count, setCount] = React.useState(0)

  const onClickPlus = () => {
    setCount(count+1);
  }
  const onClickMinus = () => {
    setCount(count - 1);
  }
  return (
      <div className='App'>
        <div>
          <h2>counter</h2>
          <h1>{count}</h1>
          <button className='plus'onClick={onClickPlus}>+</button>
          <button className='minus' onClick={onClickMinus}>-</button>
        </div>
      </div>
  );
}

export default App;
