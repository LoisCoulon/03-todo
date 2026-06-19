import { useState } from "react"
import type { Todo } from "../types/todo"

interface newTodoProps{
    onCreate:(newTodo: Omit<Todo, "id">) => void
    onCancel:() => void
}

export default function AddModal({onCreate, onCancel}:newTodoProps) {

        const [content, setContent] = useState<string>("")
        const [priority, setPriority] = useState<Todo["priority"]>("high")
    
        function handleContent(event:React.ChangeEvent<HTMLInputElement>) {
            setContent(event.target.value)
        }
    
        function handlePriority(event:React.ChangeEvent<HTMLSelectElement>) {
            setPriority(event.target.value as Todo["priority"])
        }
    
        function handleCreate() {
            const newTodo:Omit<Todo, "id"> = {
                content: content,
                isDone: false,
                priority: priority
            }
            onCreate(newTodo)
        }
    
        function handleCancel() {
            onCancel()
        }

    return(
        <div className="modal-container" onClick={onCancel}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="top-modal">
                    <input placeholder="Nom de la tâche" onChange={handleContent} className="content"/>
                <select value={priority} onChange={handlePriority} className="priority">
                    <option value="high">Importante</option>
                    <option value="medium">Moyenne</option>
                    <option value="low">Faible</option>
                </select>
                </div>
                <div className="buttons">
                    <button onClick={handleCancel}>Annuler</button>
                    <button disabled={content === ""} onClick={handleCreate}>Créer la tâche</button>
                </div>
            </div>

        </div>
    )
}