/* eslint-disable @typescript-eslint/no-explicit-any */
import { useContext, useState } from "react";
import { FormContext } from "../context/CreateFormContext";
import { Box, MenuItem, TextField, Typography } from "@mui/material";
import StepNavigation from "./StepNavigation";
import type { PersonalFormData } from "../typescript/type/type.from";

const PersonalInformation = () => {
  const formContext = useContext(FormContext);

  if (!formContext) {
    throw new Error("UseContext is not Provided");
  }

  const { state, dispatch } = formContext;

  const [errors, setErrors] = useState<PersonalFormData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    guardian: "",
    gender: "",
    qualification: "",
  });

  const validate = () => {
    const newErrors: any = {};

    if (!state.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!state.guardian.trim()) {
      newErrors.guardian = "Guardian name is required";
    }

    if (!state.email.trim()) {
      newErrors.email = "Email is required";
    }

    if (!state.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!state.password.trim()) {
      newErrors.password = "Password is required";
    }

    if (!state.gender.trim()) {
      newErrors.gender = "Gender is required";
    }

    if (!state.qualification.trim()) {
      newErrors.qualification = "Qualification is required";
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
      email: "",
      phone: "",
      password: "",
      guardian: "",
      gender: "",
      qualification: "",
    });
    dispatch({ type: "NEXT_STEP" });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        mt: 2,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          color: "#333",
          mb: 2,
        }}
      >
        Personal Details
      </Typography>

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
        label="Guardian"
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
        label="Email"
        fullWidth
        margin="normal"
        value={state.email}
        error={!!errors.email}
        helperText={errors.email}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "email",
            value: e.target.value,
          })
        }
      />

      <TextField
        label="Phone"
        fullWidth
        margin="normal"
        value={state.phone}
        error={!!errors.phone}
        helperText={errors.phone}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "phone",
            value: e.target.value,
          })
        }
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        value={state.password}
        error={!!errors.password}
        helperText={errors.password}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "password",
            value: e.target.value,
          })
        }
      />

      <TextField
        select
        label="Gender"
        fullWidth
        margin="normal"
        value={state.gender}
        error={!!errors.gender}
        helperText={errors.gender}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "gender",
            value: e.target.value,
          })
        }
      >
        <MenuItem value="">Select Gender</MenuItem>
        <MenuItem value="male">Male</MenuItem>
        <MenuItem value="female">Female</MenuItem>
      </TextField>

      <TextField
        select
        label="Qualification"
        fullWidth
        margin="normal"
        value={state.qualification}
        error={!!errors.qualification}
        helperText={errors.qualification}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "qualification",
            value: e.target.value,
          })
        }
      >
        <MenuItem>Select qualification</MenuItem>
        <MenuItem value="Higher Secondary">Higher Secondary</MenuItem>
        <MenuItem value="Guardian">Guardian</MenuItem>
        <MenuItem value="Masters">Masters</MenuItem>
      </TextField>

      <StepNavigation onNext={handleNext} />
    </Box>
  );
};

export default PersonalInformation;
