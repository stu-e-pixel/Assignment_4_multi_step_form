import type { Action, FormState } from "../typescript/type/type.from";

export const initialState: FormState = {
  step: 1,
  name: "",
  email: "",
  phone: "",
  password: "",
  guardian: "",
  gender: "",
  qualification: "",
  postoffice: "",
  policeStation: "",
  city: "",
  states: "",
  nationality: "",
  pincode: "",
};

export const formReducer = (state: FormState, action: Action): FormState => {
  switch (action.type) {
    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };

    case "UPDATE_FIELD":
      return {
        ...state,
        [action.field]: action.value,
      };

    default:
      return state;
  }
};
