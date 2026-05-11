import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Task 1" },
    { id: 2, task: "Task 2" },
  ])
  const [inprogress, setInprogress] = useState([{ id: 5, task: "Task 5" }])
  const [completed, setCompleted] = useState([{id: 6, task: "Task: 6"}])


  //move todo to in progress
  const moveToInprogress = (todo) => {
    setInprogress([...inprogress, todo])

    //remove the todo from todos
    setTodos(todos.filter((task) => task !== todo))
  }

  //move todo to completed
  const moveToCompleted = (todo) => {
    setCompleted([...completed, todo])

    //remove the todo from inprogress
    setInprogress(inprogress.filter((task) => task !== todo))
  }


  return (
    <>
      <div className='bg-blue-200'>
        <h1 className='text-2xl text-black'>Jira Workflow Status</h1>
        <div className='flex min-h-80'>
          <div className='w-100 flex flex-col'>
            <h2 className='bg-blue-500'>To Do</h2>
            {todos.map((todo) => (
              <l1 
                key={todo.id} 
                className='text-2xl text-black p-2 border-b cursor-pointer hover:bg-amber-200'
                onClick={() => moveToInprogress(todo)}
              >
                {todo.task}
              </l1>
            ))}
          </div>
          <div className='w-100 flex flex-col'>
            <h2 className='bg-amber-500'>In Progress</h2>
              {inprogress.map((todo) => (
                <l1 
                  key={todo.id} 
                  className='text-2xl text-black p-2 border-b cursor-pointer hover:bg-amber-200'
                  onClick={() => moveToCompleted(todo)}
                >
                  {todo.task}
                </l1>
              ))}
          </div>
          <div className='w-100 flex flex-col'>
            <h2 className='bg-green-500'>Completed</h2>
              {completed.map((todo) => (
                <l1 
                  key={todo.id} 
                  className='text-2xl text-black p-2 border-b cursor-text'
                >
                  {todo.task}
                </l1>
              ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default App
