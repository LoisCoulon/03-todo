import type { Todo } from "../types/todo"
import './style/todoitem.css'

interface TodoItemProps{
    todo: Todo
    removeItem:(id:number) => void
    editItem:(id:number) => void
}


export default function ToDoItem({todo, removeItem,editItem}: TodoItemProps) {

 

    return(
        <div className="item-container">
          <p className="content">{todo.content}</p>
          <p>Statut : {todo.isDone ?  "Fait  ✅" : "à faire ❗"}</p>
          <p>Priorité : {todo.priority === "high" ? "Importante 🔴" : todo.priority === "medium" ? "Moyenne 🟠" : "Faible 🟡"}</p>
         <div className="buttons">
             <button onClick={() => removeItem(todo.id)}>Supprimer</button>
             <button onClick={() => editItem(todo.id)}>Modifier</button>
         </div>
        </div>
    )
}