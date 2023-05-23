import { useState } from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom'
import router from './Router/Router'
// import router from './Router/Router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
       <RouterProvider router={router} />
      {/* <p>hello world</p> */}
    </div>
  )
}

export default App
