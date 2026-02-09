import React, {useState} from 'react'

const App = () => {
  const submitHandler = (e) =>{
    e.preventDefault()
    const copytask = [...task];
    copytask.push({title,detail})
    settask(copytask)
    settitle('')
    setdetail('')
  }
  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
  const [task, settask] = useState([])
  return (
    <div className='h-screen lg:flex bg-black text-white overflow-hidden'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 gap-4 flex-col p-10 overflow-hidden'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>
          <input type="text" className='px-5 py-2 border-2 font-medium rounded w-full outline-none' placeholder='Enter Notes Heading' value={title} onChange={(e)=>{
            settitle(e.target.value)
          }}/>

          <textarea type="text" className='px-5 py-2 h-32 font-medium border-2 rounded w-full outline-none' placeholder= 'Write details' value={detail} onChange={(e)=>{
            setdetail(e.target.value)
          }}/>
          <button  className='bg-white text-black px-5 py-2 font-medium rounded w-full outline-none'>Add Notes</button>
      </form>
      <div className='lg:w-1/2 p-5 lg:border-l-2 h-full flex flex-col overflow-hidden'>
          <h1 className='text-4xl font-bold'>Recent Notes</h1>
          <div className=' flex-1 flex flex-wrap gap-5 items-start justify-start mt-5 h-[90%] overflow-y-auto no-scrollbar'>
            {task.map(function(elem,idx){
              return <div key={idx} className='h-52 w-40 rounded-2xl text-black p-4 bg-white break-words'>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-red-800 line-clamp-6'>{elem.detail}</p>
              </div>
            })}
          </div>    
      </div>
    </div>
  )
}

export default App