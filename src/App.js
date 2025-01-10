import axios from "axios";
import "./App.css";
import { useState, useEffect } from "react";
import OneCard from "./components/OneCard"
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  const [users, setusers] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setusers(res.data));
  }, []);
  console.log(users)
  return (
    <div className="App">
      {users.map((el) => (
        <OneCard user={el} />
      ))}
    </div>
  );
}

export default App;
