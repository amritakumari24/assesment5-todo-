import TodoItem from './TodoItem'
import './TodoList.css'


function TodoList({title, todos, onToggle, onDelete}){
    return(
        <div className="todo-section">
            <h2> {title} <span className="count">{todos.length} </span></h2>

            {todos.length === 0 && <p className="empty"> No todos here</p>}
            <div className="todo-list">
            {todos.map(todo=>(
                <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
                />  
            ))
            }
            </div>
        </div>
    )
}
export default TodoList;