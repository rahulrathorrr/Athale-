import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import OurStory from './Pages/OurStory'
import KitchenTech from './Pages/KitchenTech'
import Platform from './Pages/Platform'
import GetInTouch from './Pages/GetInTouch'
import Legal from './Pages/Legal'

const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/',
        element: <Home/>
      },
      {
        path:'/our-story',
        element: <OurStory/>
      },
      {
        path:'/kitchen-tech',
        element: <KitchenTech/>
      },
      {
        path:'/platform',
        element: <Platform/>
      },
      {
        path:'/get-in-touch',
        element: <GetInTouch/>
      },
      {
        path:'/data-practices',
        element: <Legal/>
      },
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App