import { useEffect, useState } from 'react'
import './App.css'
import { mockTodos } from './datas/mockTodos'
import type { Todo } from './types/todo'
import TodoList from './components/TodoList'
import EditModal from './components/EditModal'
import AddModal from './components/AddModal'


function App() {

  const stored = localStorage.getItem('todos')
  const [todos, setTodos] = useState<Todo[]>(stored !== null ? JSON.parse(stored) : mockTodos)
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  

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

  function cancelEdit(){
    setEditingTodo(null)
    setIsCreating(false)
  }

    function cancelCreate(){
    setIsCreating(false)
  }

function createTodo(newTodo: Omit<Todo, "id">) {
  const todoWithId: Todo = {
    ...newTodo,
    id: Date.now()
  }
  setTodos([...todos, todoWithId])
  setIsCreating(false)
}

function openAddModal (){
  setIsCreating(true)
}

useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos))
}, [todos])


  return (
    <>
    <h1>Ma liste de Todos</h1>
    <button onClick={openAddModal }>Ajouter une tache</button>
    <TodoList todos={todos} removeItem={removeItem} editItem={editItem}/>
    {editingTodo !== null && (<EditModal todo={editingTodo} onSave={saveTodo} onCancel={cancelEdit}/>)}
      {isCreating && <AddModal onCancel={cancelCreate} onCreate={createTodo}/>}
    </>
  )
}

export default App
