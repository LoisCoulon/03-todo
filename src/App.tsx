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
  const [filterStatus, setFilterStatus] = useState<"all" | "done" | "notDone">("all")
  const [filterPriority, setFilterPriority] = useState<"all" | "low" | "medium" | "high">("all")

  const filteredTodos = todos.filter(todo => {
  const matchesStatus = filterStatus === "all" || (filterStatus === "done" && todo.isDone) || (filterStatus === "notDone" && !todo.isDone)
  const matchesPriority = filterPriority === "all" || filterPriority === todo.priority
  return matchesStatus && matchesPriority
})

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

function handleFilterPriority(event: React.ChangeEvent<HTMLSelectElement>) {
  setFilterPriority(event.target.value as Todo["priority"] | "all")
}

function handleFilterStatus(event: React.ChangeEvent<HTMLSelectElement>) {
  setFilterStatus(event.target.value as "all" | "done" | "notDone")
}



useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos))
}, [todos])


  return (
    <div className='container'>
      <h1>Ma liste de Todos</h1>
      <div className='top-container'>
        <div className='filter-container'>
          <p>Sélectionner un filtre :</p>
          <select onChange={handleFilterPriority} value={filterPriority} name="priority filter">
            <option value="all">Tous</option>
            <option value="high">Haute</option>
            <option value="medium">Moyenne</option>
            <option value="low">Basse</option>
          </select>
          <select onChange={handleFilterStatus} value={filterStatus} name="isDone filter">
            <option value="all">Tous</option>
            <option value="done">Fait</option>
            <option value="notDone">A faire</option>
          </select>
        </div>
        <button onClick={openAddModal }>Ajouter une tache</button>
      </div>
      <TodoList todos={filteredTodos} removeItem={removeItem} editItem={editItem}/>
      {editingTodo !== null && (<EditModal todo={editingTodo} onSave={saveTodo} onCancel={cancelEdit}/>)}
        {isCreating && <AddModal onCancel={cancelCreate} onCreate={createTodo}/>}
    </div>
  )
}

export default App
