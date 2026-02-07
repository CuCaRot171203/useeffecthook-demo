import { useState } from 'react'
import './App.css'
import TodoList from './components/TodoList';

function App() {
  const [showTodo, setShowTodo] = useState<boolean>(true);

  return (
    <div style={{ padding: 20 }}>
            <h1>USE EFFECT – API DEMO</h1>

            {/* Toggle component */}
            <button onClick={() => setShowTodo(prev => !prev)}>
                Toggle TodoList
            </button>

            <hr />

            {showTodo && <TodoList />}
    </div>
  )
}

export default App
