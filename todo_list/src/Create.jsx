import React, { useState } from 'react'
import axios from 'axios'

function Create() {
        const [task,setTask] =useState();

        const handleAdd=()=>{
            axios.post('http://localhost:3000/add',{task:task})
            .then(result=>
              location.reload()
            )
            .catch(err=>console.log(err))
        }

  return (
    <div>
        <form className='create_form' >
        <input type="text" placeholder='Enter new task' onChange={(e)=>setTask(e.target.value)}/>
        <button onClick={handleAdd} type='button'>Create</button>
        </form>
    </div>
  )
}

export default Create