import type { Todo } from "../types/todo";
import ToDoItem from "./TodoItem";
import './todolist.css'

interface TodoListProps{
    todos: Todo[],
    removeItem:(id:number) => void
}

export default function TodoList({todos,removeItem}:TodoListProps) {
    return(
        <div className="list-container">
            {todos.map((todo) => (
                <ToDoItem todo={todo} key={todo.id} removeItem={removeItem}/>
            ))}
        </div>
    )
}