import React, { useState } from 'react'
import { useContext } from 'react'
import { TaskContext } from '../store/task-store-management'

const NewTask = () => {
    const {addTask} = useContext(TaskContext)
    const [enteredTask, setEnteredTask] =useState('')

    function handleChange(event){
       setEnteredTask(event.target.value)
    }

    function handleClick(){
        
        if(enteredTask.trim() === ''){
            return alert(<p>{enteredTask.message}</p>);
        }
        addTask(enteredTask)
        setEnteredTask(' ')
    }
  return (
    <div className='flex item-center gap-4'>
        <input type='text' className='w-64 px-2 py-2 rounded-sm bg-stone-200' onChange={handleChange} value={enteredTask} />
        <button className='text-stone-700 hover:text-stone-950 bg-blue-700 px-2 py-1 rounded-md' onClick={handleClick}>Add Task</button>
    </div>
  )
}

export default NewTask