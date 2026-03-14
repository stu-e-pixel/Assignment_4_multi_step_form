import { createContext } from "react"
import type { Action, FormState } from "../typescript/type/type.from"

type FormContextType = {
  state: FormState
  dispatch: React.Dispatch<Action>
}
export const FormContext = createContext<FormContextType | null>(null)