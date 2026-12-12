import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  function load() {
    axios.get(
        "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/todos.json"
      )
      .then((res) => {
        const data = res.data;
        const todos = [];
        for (const key in data) {
          todos.push({ id: key, text: data[key].text });
        }
        setTodos(todos);
      });
  }
  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <form action="">
        <input type="text" />
        <input type="text" />
      </form>
    </div>
  );
}
