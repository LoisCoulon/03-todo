import { useState } from "react";
import type { Todo } from "../types/todo";
import "./style/editmodal.css"

interface EditedTodoProps{
    todo: Todo,
    onSave:(updatedTodo: Todo) => void
    onCancel:() => void
}

export default function EditModal({todo,onSave, onCancel}: EditedTodoProps) {

    const [content, setContent] = useState(todo.content)
    const [isDone, setIsDone] = useState(todo.isDone)
    const [priority, setPriority] = useState(todo.priority)

    function handleContent(event:React.ChangeEvent<HTMLInputElement>) {
        setContent(event.target.value)
    }

    function handleIsDone(event:React.ChangeEvent<HTMLSelectElement>) {
        if (event.target.value === "done") {
            setIsDone(true)
        } else setIsDone(false)
    }

    function handlePriority(event:React.ChangeEvent<HTMLSelectElement>) {
        setPriority(event.target.value as Todo["priority"])
    }

    function handleSave() {
        const updatedTodo:Todo = {
            id: todo.id,
            content: content,
            isDone: isDone,
            priority: priority
        }
        onSave(updatedTodo)
    }

    function handleCancel() {
        onCancel()
    }

    return(
        <div className="modal-container" onClick={onCancel}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="top-modal">
                    <input onChange={handleContent} className="content" value={content}/>
                <select value={isDone ? "done" : "notDone"} onChange={handleIsDone} className="isdone">
                    <option value="done" >Fait</option>
                    <option value="notDone" >à faire</option>
                </select>
                <select value={priority} onChange={handlePriority} className="priority">
                    <option value="high">Importante</option>
                    <option value="medium">Moyenne</option>
                    <option value="low">Faible</option>
                </select>
                </div>
                <div className="buttons">
                    <button onClick={handleCancel}>Annuler</button>
                    <button disabled={content === ""} onClick={handleSave}>Enregistrer</button>
                </div>
            </div>

        </div>
    )
}