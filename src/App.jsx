import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './components/Home'
import Paste from './components/Paste'
import ViewPaste from './components/ViewPaste'
import { Toaster } from 'react-hot-toast'

const router = createBrowserRouter([
  {
    path:"/",
    element:
    <div>
      <Navbar/>
      <Home/>
    </div>
  },
  {
    path:"/paste",
    element:
    <div>
      <Navbar/>
      <Paste/>
    </div>
  },
  {
    path:"/pastes/:id",
    element:
    <div>
      <Navbar/>
      <ViewPaste/>
    </div>
  },
])

function App() {
  
  return (
    <>
      <RouterProvider router={router}/>
      <Toaster/>
    </>
  )
}

export default App
