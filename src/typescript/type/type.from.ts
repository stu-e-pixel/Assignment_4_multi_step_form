export type FieldType =
  | "policeStation"
  | "nationality"
  | "pincode"
  | "postoffice"
  | "city"
  | "states"
  | "email"
  | "password"
  | "textarea"
  | "name"
  | "guardian"
  | "gender"
  | "profection"
  | "phone"
  | "text";

export type PersonalFormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  guardian: string;
  gender: string;
  qualification: string;
};
export type AddressFormData = {
  name: string;
  guardian: string;
  postoffice: string;
  policeStation: string;
  city: string;
  states: string;
  nationality: string;
  pincode: string;
};
export type FormState = {
  step: number;
  name: string;
  email: string;
  phone: string;
  password: string;
  guardian: string;
  gender: string;
  qualification: string;
  postoffice: string;
  policeStation: string;
  city: string;
  states: string;
  nationality: string;
  pincode: string;
};
export type Action =
  | { type: "NEXT_STEP" }
  | { type: "PREVIOUS_STEP" }
  | { type: "UPDATE_FIELD"; field: string; value: string };
