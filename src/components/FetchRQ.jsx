import { useQuery } from '@tanstack/react-query'
import React from 'react'

const FetchRQ = () => {
  const getPostData= async() =>{
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      if(!res.ok){
        throw new Error('Failed to fetch data')
      }
      const data =await res.json();
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  const {data=[],isLoading,isError,error} = useQuery({
    queryKey:['posts'], //useState
    queryFn: getPostData, //useEffect
  })
if(isLoading) return <h2 style={{color:"white",fontSize:"45px", textAlign:"center"}}>Loading...</h2>
if(isError) return <p>Error:{error.message || "Something went wrong..."}</p>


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

export default FetchRQ
