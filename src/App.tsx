import { useState } from 'react'
import './App.css'
import { mockTodos } from './datas/mockTodos'
import type { Todo } from './types/todo'
import TodoList from './components/TodoList'
import EditModal from './components/EditModal'


function App() {

  const [todos, setTodos] = useState<Todo[]>(mockTodos)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)

  function removeItem(id:number) {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  function editItem(id:number){
    const edited = todos.find((todo) => todo.id === id)
    if (edited !== undefined) {
      setEditingTodo(edited)
    }    
    
  }

  function saveTodo(updatedTodo:Todo) {
    setTodos(todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo))
    setEditingTodo(null)
  }

  function cancel(){
    setEditingTodo(null)
  }


  return (
    <>
    <h1>Ma liste de Todos</h1>
    <button>Ajouter une tache</button>
    <TodoList todos={todos} removeItem={removeItem} editItem={editItem}/>
    {editingTodo !== null && (<EditModal todo={editingTodo} onSave={saveTodo} onCancel={cancel}/>)}
      
    </>
  )
}

export default App
