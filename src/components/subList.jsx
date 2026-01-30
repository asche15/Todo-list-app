import { useState } from "react"
import axios from "axios"


const SubList = ({ todo, onDelete, completness }) => {
 const [isChecked, setIsChecked] = useState(!!todo.completed)

  const handleChange = (e) => {
  const checkedValue = e.target.checked
   setIsChecked(checkedValue)
 }


 const deleteTask = (id) => {
  const url = `http://localhost:3000/todos/${id}`
  axios.delete(url)
   .then(() => onDelete(id))
 }

 

  return (
    <>
    <div className="sublist" >

      {isChecked ?(
        <ul className="sublist__item" key={todo.id}>
          <span className="sublist__text sublist__text--done"><del>{todo.task}</del></span>
          <input 
            className="sublist__check"
            type="checkbox"  
            onChange={handleChange}
            checked = {isChecked} />     
          <button className="sublist__delete" type="delete" onClick={() => deleteTask(todo.id)}>delete</button> 
        </ul>


      ):(
        
        <ul className="sublist__item" key={todo.id}>
          <span className="sublist__text">{todo.task}</span>
          <input 
            className="sublist__check"
            type="checkbox"  
            onChange={handleChange}
            checked =  {isChecked}
            onClick={completness}
            /> 
          <button className="sublist__delete" type="delete" onClick={() => deleteTask(todo.id)}>delete</button>
        </ul>


      )}
    </div>    
    </>
  )
}

export default SubList
