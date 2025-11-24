import { useState } from "react"
import logo from './images/logo.svg';
import './App.css';

function App() {

  // let name = "Mohammad Arhami";
  const [name , setName] = useState("Mohammad")
  const [events ] = useState([
    {title : "a" , id : 1},
    {title : "b" , id : 2},
    {title : "c" , id : 3},
    {title : "d" , id : 4},
    {title : "e" , id : 5},
    {title : "f" , id : 6}
  ]);

  const handlClick = () => {
    // name = "Milad Arhami";

    setName("Milad")

    console.log(name);
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>{name}</h1>
        <button onClick={handlClick}>Click Me</button>

        {
          events.map((item) => (
            <div key={events.id}>
              <h2>{item.title}</h2>
            </div>
          ))
        }


      </header>
    </div>
  );
}

export default App;
