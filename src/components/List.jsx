import { useEffect, useState } from "react"
import axios from 'axios'
import SubList from "./subList"

function Lists (){
 const [data, setData] = useState('')
 const [todos, setTodos] = useState([])
 const url = 'http://localhost:3000/todos'

 useEffect(() => {
  axios.get(url)
   .then(response => setTodos(response.data))
 }, [])


 const tasksList = (e) => {
  e.preventDefault()
  
 const newData = {
  task: data,
  completed: false
 }
 
  if(newData.task != ''){
   axios.post(url, newData)
    .then(response => 
      setTodos(prev => prev.concat(response.data))
    )
   setData('')
  }
 
  }


const completness = (id) =>{
    const url = `http://localhost:3000/todos/${id}`
    const todo = todos.find(t => t.id === id)
    const changed = {...todo, completed : !todo.completed}
    axios.patch(url, changed)
    .then( response => setTodos(todos.map(todo => todo.id === id ? response.data : todo)))
  
 }


  return(
    <>
    <form className="todo-form" onSubmit={tasksList}>
      <label className="todo-form__label" htmlFor="addTodo">Input task: </label>
      <input
       className="todo-form__input" 
       type="text" 
       id ="addTodo" 
       value = {data}
       onChange={e => setData(e.target.value)}
       autoComplete="off"/>
      <button className="todo-form__submit" types = 'submit'>Add</button>
    </form>
     {todos.map(todo => (
        <SubList
          key={todo.id}
          todo={todo}
          onDelete={(id) => setTodos(prev => prev.filter(item => item.id !== id))}
          completness={() => completness(todo.id) }
        />
       ))}  
    </>
  
  )
}

 export default Lists