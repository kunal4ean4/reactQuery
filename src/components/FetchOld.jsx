import React, { useState,useEffect } from 'react'
import axios from 'axios'
const FetchOld = () => {
  const[data,setData]=useState([])
  const[isLoading,setIsLoading]=useState(false)
  useEffect(()=>{
    async function getPostData(){
      setIsLoading(true)
      try{
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts")
        
        setData(res.data)
        
      }catch(error){
        throw new Error("Something went wrong", error)
      }
      setIsLoading(false)
    }
    getPostData();
  },[])

  if(isLoading) return <h1>Loading...</h1>
  
  return (
    <div>
      <ul className='section-accordion'>
        {data.map((item)=>{
          return(
         
            <li key={item.id}>
              <p>{item.title}</p>
              <p>{item.body}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default FetchOld
