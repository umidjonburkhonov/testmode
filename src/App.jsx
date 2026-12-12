import useTodos from "./useTodos";

export default function App() {
  const { todos, text, setText, addTodo, delTodo } = useTodos();

  return (
    <div>
      <form onSubmit={addTodo}>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Добавить что-нибудь"
        />
        <button type="submit">Добавить</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => delTodo(todo.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}