
import './App.css'
import TodoList from './components/TodoList'
import {useEffect, useState} from 'react'
import AddTodoForm from './components/AddTodoForm'


const API_URL = "https://backendapi-cwp7.onrender.com/api/todos"


function App() {
  
const [todos, setTodos] = useState([])
const [loading, setLoading] = useState (false)

useEffect(()=>{
fetchTodos()
}, [])

const fetchTodos = async()=>{
  setLoading(true)
  try {
    const response = await fetch(API_URL)
    const data = await response.json()
    setTodos(data)
  } catch (error) {
    console.error("Error fetching todos:", error)
  } finally {
    setLoading(false)
  }
}

const addTodo = async(title)=>{
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({title}),
    })
    if (!response.ok) {
      throw new Error('Failed to add todo')
    }
    const newTodo = await response.json()
    setTodos((prevTodos)=> [...prevTodos, newTodo])
  } catch (error) {
    console.error("Error adding todo:", error)
  }
}

const toggleTodo = async(id, completed)=>{    
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({completed}),
    })
    if (!response.ok) {
      throw new Error('Failed to update todo')
    }
    const updatedTodo = await response.json()
    setTodos((prevTodos)=>
      prevTodos.map((todo)=>
        todo._id === id ? updatedTodo : todo
      )
    )
  } catch (error) {
    console.error("Error updating todo:", error)
  }
}

const deleteTodo = async(id)=>{
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error('Failed to delete todo')
    }
    setTodos((prevTodos)=> prevTodos.filter((todo)=> todo._id !== id))
  } catch (error) {
    console.error("Error deleting todo:", error)
  }
}
const activeTodos = todos.filter((todo)=> !todo.completed)
const completedTodos = todos.filter((todo)=> todo.completed)  

  return (

<div className="app">
  <h1>Todo App</h1>
  <AddTodoForm onAdd={addTodo} />
 {loading && <p>Loading todos...</p>}
 <TodoList title="Active" todos={activeTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
  <TodoList title="Completed" todos={completedTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
  </div>
  )
}

export default App
