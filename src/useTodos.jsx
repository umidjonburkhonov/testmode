import { useState, useEffect } from "react";
import axios from "axios";

const url =
    "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/todos";

export default function useTodos() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");

    function load() {
    axios.get(`${url}.json`).then((res) => {
        const data = Object.entries(res.data || {}).map(([id, todo]) => ({
        id,
        ...todo,
        }));
        setTodos(data);
    });
    }

    useEffect(() => {
    load();
    }, []);

    function addTodo(e) {
    e.preventDefault();
    if (!text.trim()) return;

    axios.post(`${url}.json`, { text }).then((res) => {
        setTodos((prev) => [...prev, { id: res.data.name, text }]);
        setText("");
    });
    }

    function delTodo(id) {
    axios.delete(`${url}/${id}.json`).then(() => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    });
    }

    return { todos, text, setText, addTodo, delTodo };
}