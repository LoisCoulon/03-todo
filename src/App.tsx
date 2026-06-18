import { useState } from 'react'
import './App.css'
import { mockTodos } from './datas/mockTodos'
import type { Todo } from './types/todo'
import TodoList from './components/TodoList'


function App() {

  const [todos, setTodos] = useState<Todo[]>(mockTodos)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  function removeItem(id:number) {
    setTodos(todos.filter(todo => todo.id !== id))
  }


  return (
    <>
    <h1>Ma liste de Todos</h1>
    <button>Ajouter une tache</button>
    <TodoList todos={todos} removeItem={removeItem}/>
      
    </>
  )
}

export default App
