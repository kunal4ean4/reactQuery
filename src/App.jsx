import React from 'react'
import MainLayout from './components/MainLayout'
import Home from './components/Home'
import FetchOld from './components/FetchOld'
import FetchRQ from './components/FetchRQ'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
const router = createBrowserRouter([
  {
    path:"/",
    element:<MainLayout/>,
    children:[
      {
        index:true,
        element:<Home/>,

      },
      {
        path:"trad",
        element:<FetchOld/>
      },
      {
        path:"rq",
        element:<FetchRQ/>
      },
    ]
  }
])
const App = () => {
  const queryclient=new QueryClient();
  return(
    <QueryClientProvider client={queryclient}>
      <RouterProvider router={router}></RouterProvider>
    </QueryClientProvider>
  )

  
  
}

export default App
