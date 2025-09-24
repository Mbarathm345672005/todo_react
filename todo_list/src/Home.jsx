import React,{useState,useEffect} from 'react'
import Create from './Create'
import axios from 'axios';
import {BsFillTrashFill,BsCircleFill, BsFillCheckCircleFill} from 'react-icons/bs';


function Home() {
    const [todos,setTodos]=useState([]);
    useEffect(()=>{
      axios.get('http://localhost:3000/get')
      .then(result=>setTodos(result.data))
      .catch(err=>console.log(err))
    },[])

    const handleEdit=(id)=>{
      axios.put('http://localhost:3000/update/'+id)
      .then(result=>location.reload())
      .catch(err=>console.log(err))

    }

    const handleDelete=(id)=>{
      axios.delete('http://localhost:3000/delete/'+id)
      .then(()=>location.reload())
      .catch(err=>console.log(err))
    }
  return (

    <div className='home'>
        <h1>TODO LIST</h1>
        <Create />
        {
            todos.length===0?
            <h1>No TODO List</h1>
            :
            todos.map(todo=>(
                <div className='task'>
                  <div className='checkbox' onClick={()=>handleEdit(todo._id)}>
                    {todo.done===true ?
                    <BsFillCheckCircleFill className="icons" />
                    :
                    <BsCircleFill className="icons"/>
                    }
                  <p className={todo.done? "linethrough":""}>{todo.task}</p>
                </div>
                <span><BsFillTrashFill className="icons" onClick={()=>handleDelete(todo._id)}/></span>
                </div>
            ))
        }
    </div>
  )
}

export default Home