
import { RouterProvider } from 'react-router-dom'
import './App.css'
import { Routes } from './routes/Routes'
import FormProvider  from './context/FormProvider'

function App() {
  

  return (
    <>
    <FormProvider>
      <RouterProvider router={Routes}/>
      </FormProvider>
    </>
  )
}

export default App
