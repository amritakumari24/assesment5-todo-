import { useState } from "react";
import './AddTodoForm.css';


function AddTodoForm({ onAdd}){
    const [text, setText] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSumbit = async(e)=>{
        e.preventDefault()
        if (!text.trim()) return 

        setLoading(true)
        await onAdd(text.trim())
        setText('')
        setLoading(false)
    }
        return(
            <form className="add-form" onSubmit={handleSumbit}>
            <input
            type ="text"
            placeholder="Add new todo"
            value={text}
            onChange={(e)=> setText (e.target.value)}
            disabled={loading}
            />
            <button disabled={!text.trim() || loading}>Add</button>
            </form>


        )
    
}
export default AddTodoForm;