import { useState } from "react"
import logo from './images/logo.svg';
import './App.css';

function App() {

  const [showEvents , setShowEvents] = useState(true);

  const [events , setEvents ] = useState([
    {title : "a" , id : 1},
    {title : "b" , id : 2},
    {title : "c" , id : 3},
    {title : "d" , id : 4},
    {title : "e" , id : 5},
    {title : "f" , id : 6}
  ]);

  const handlClick = (id) => { 
    setEvents((prevEvents) => {
      return prevEvents.filter((e) => {
        return id !== e.id
      })
    })
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />

      {
        showEvents && (
          <div>
            <button className="btn" onClick={() => {setShowEvents(false)}}>Hide</button>
          </div>
        )
      }

      {
        !showEvents && (
          <div>
            <button  className="btn" onClick={() => {setShowEvents(true)}}>Show</button>
          </div>
        )
      }

      <div className="items-container">
      {
        showEvents && events.map((item , index) => (
          <div key={events.id}>
            <h2>{index + 1} = {item.title}</h2>
            <button className="del" onClick={() => handlClick(item.id)}>Delete</button>
          </div>
        ))
      }
      </div>


      </header>
    </div>
  );
}

export default App;
