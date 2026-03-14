import  { useReducer, type ReactNode } from 'react'
import { FormContext } from './CreateFormContext'
import { formReducer, initialState } from '../reducer/FormReducer'

const FormProvider = ({children}:{children:ReactNode}) => {
    const [state,dispatch]=useReducer(formReducer,initialState)
  return (
    <FormContext value={{state,dispatch}}>{children}</FormContext>
  )
}

export default FormProvider