import './App.css'
import { RouterProvider } from '@tanstack/react-router'
import {router} from './core/pages/routes/router'

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
