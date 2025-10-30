import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {
   
  const [DataResponse, setDataResponse] = useState([])
  const [index, setIndex] = useState(1)

  let printUserData = <h3 className='text-gray-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'> Loading...</h3>
  if (DataResponse.length>0){
    printUserData = DataResponse.map(function(elem,idx){
      return <div>
        <Card elem = {elem}/> 
      </div>
    })
  }

  const Buttonchalao = async() =>{
    const response = await axios.get( `https://picsum.photos/v2/list?page=${index}&limit=30` )
    setDataResponse(response.data)
  }

useEffect(function(){
  Buttonchalao()
},[index])

  return (
    <div className='h-full bg-black p-4 text-white'>
      <div className='flex flex-wrap gap-7 mt-6'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-9 gap-7'>
        <button onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setDataResponse([])
          }
        }} className='bg-amber-400 text-black rounded-xl text-sm font-semibold px-4 py-2'>Prev</button>
        <h3>Page {index}</h3>
        <button onClick={()=>{
          setIndex(index+1)
          setDataResponse([])
        }}
        className='bg-amber-400 text-black rounded-xl text-sm font-semibold px-4 py-2'>Next</button>
      </div>
    </div>
    
  )
}

export default App