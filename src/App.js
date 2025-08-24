
import React from 'react';
import './App.css';

function App() {
  const [open, setOpen] = React.useState(false);

  const onClickBtn = () => {
    setOpen(!open);
  }
  return (
    <div className="App">
      <button className='open-modal-btn' onClick={onClickBtn}>modal window</button>

        <div className={`overlay ${open ? 'show' : ''}`}>
        <div className="modal">
        <svg height="200" viewBox="0 0 200 200" width="200" onClick={onClickBtn}><title />
            <path d="M114,100l49-49a9.9,9.9,0,0,0-14-14L100,86,51,37A9.9,9.9,0,0,0,37,51l49,49L37,149a9.9,9.9,0,0,0,14,14l49-49,49,49a9.9,9.9,0,0,0,14-14Z" />
          </svg>
          <h1>my name bebra</h1>
        </div>
      </div>
    </div>
  );
}

export default App;
