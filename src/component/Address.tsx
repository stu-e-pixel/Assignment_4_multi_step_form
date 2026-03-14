/* eslint-disable @typescript-eslint/no-explicit-any */
import { useContext, useState } from "react";
import { FormContext } from "../context/CreateFormContext";
import { Box, TextField, Typography } from "@mui/material";
import StepNavigation from "./StepNavigation";
import type { AddressFormData } from "../typescript/type/type.from";

const Address = () => {
  const useFormContext = useContext(FormContext);
  if (!useFormContext) {
    throw new Error("UseContext is not Provided");
  }
  const { state, dispatch } = useFormContext;
  const [errors, setErrors] = useState<AddressFormData>({
    name: "",
    guardian: "",
    postoffice: "",
    policeStation: "",
    city: "",
    states: "",
    nationality: "",
    pincode: "",
  });
  const validate = () => {
    const newErrors: any = {};

    if (!state.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!state.guardian.trim()) {
      newErrors.guardian = "Guardian name is required";
    }

    if (!state.postoffice.trim()) {
      newErrors.postoffice = "Post Office is required";
    }

    if (!state.policeStation.trim()) {
      newErrors.policeStation = "Police Station is required";
    }

    if (!state.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!state.states.trim()) {
      newErrors.states = "State is required";
    }

    if (!state.nationality.trim()) {
      newErrors.nationality = "Nationality is required";
    }

    if (!state.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^[0-9]{6}$/.test(state.pincode)) {
      newErrors.pincode = "Pincode must be 6 digits";
    }

    return newErrors;
  };

  const handleNext = () => {
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({
      name: "",
      guardian: "",
      postoffice: "",
      policeStation: "",
      city: "",
      states: "",
      nationality: "",
      pincode: "",
    });
    dispatch({ type: "NEXT_STEP" });
  };

  return (
    <Box>
      <Typography variant="h5">Address</Typography>
      <TextField
        label="Name"
        fullWidth
        margin="normal"
        value={state.name}
        error={!!errors.name}
        helperText={errors.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "name",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="guardian"
        fullWidth
        margin="normal"
        value={state.guardian}
        error={!!errors.guardian}
        helperText={errors.guardian}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "guardian",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="postoffice"
        fullWidth
        margin="normal"
        value={state.postoffice}
        error={!!errors.postoffice}
        helperText={errors.postoffice}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "postoffice",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="policeStation"
        fullWidth
        margin="normal"
        value={state.policeStation}
        error={!!errors.policeStation}
        helperText={errors.policeStation}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "policeStation",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="city"
        fullWidth
        margin="normal"
        value={state.city}
        error={!!errors.city}
        helperText={errors.city}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "city",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="states"
        fullWidth
        margin="normal"
        value={state.states}
        error={!!errors.states}
        helperText={errors.states}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "states",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="nationality"
        fullWidth
        margin="normal"
        value={state.nationality}
        error={!!errors.nationality}
        helperText={errors.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "nationality",
            value: e.target.value,
          })
        }
      />
      <TextField
        label="pincode"
        fullWidth
        margin="normal"
        value={state.pincode}
        error={!!errors.pincode}
        helperText={errors.pincode}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "pincode",
            value: e.target.value,
          })
        }
      />
      <StepNavigation onNext={handleNext} />
    </Box>
  );
};

export default Address;
