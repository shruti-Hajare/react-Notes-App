import React ,{useState} from 'react'
import { X } from 'lucide-react';


const App = () => {

  const [title,setTitle] =useState('');
  const [details,setDetails]=useState('');

  const[task,setTask]=useState([])

  const submitHandler=(e)=>{
    e.preventDefault()

    const copyTask=[...task];

    copyTask.push({title,details})
    setTask(copyTask)
    console.log(task);
    
    
    setTitle('');
    setDetails('');
  }

  const deleteNote=(idx)=>{
  const copyTask=[...task];
  
  copyTask.splice(idx,1)
  setTask(copyTask)
  
}

  return (
    <div className='h-screen lg:flex bg-black text-white' >
      
      <form onSubmit={(e)=>{
        submitHandler(e);
      }} className='flex gap-4 lg:w-1/2 p-10 items-start flex-col '>
        <h1 className='text-4xl font-bold '>Add Notes</h1>
          
          
        <input type="text" placeholder='Enter Task'
        className='px-5 w-full py-2 border-2 rounded outline-none font-medium'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
          
        }}
        />
        
        
        <textarea type="text" className='px-5 h-50 w-full py-2 border-2  rounded outline-none '
         placeholder='Enter Details'
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}
         />


         <button className='bg-white active:scale-95 w-full text-black px-5 py-2 rounded outline-none'>Add Notes</button>
        
      </form>
      <div className='lg:w-1/2 border-l-2  p-10'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
        
        <div className='flex  item-start justify-start px-12 flex-wrap gap-6 mt-5 h-[90%] overflow-auto'>
         {task.map(function(elem,idx){
          return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 rounded-xl text-black  pt-9 pb-4 px-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover '>

            <div>
            <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3> 
            <p className='mt-4 leading-tight font-medium text-gray-500 '>{elem.details}</p>
            
            </div>  
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>
                Delete
              </button>
            </div>
          
         })}      
        </div>
      </div>
    </div>
  )
}

export default App
