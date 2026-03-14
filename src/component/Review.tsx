import { useContext } from "react";
import { FormContext } from "../context/CreateFormContext";
import { Box, Divider, Typography } from "@mui/material";
import StepNavigation from "./StepNavigation";

const Review = () => {
  const useFormContext = useContext(FormContext);
  if (!useFormContext) {
    throw new Error("UseContext is not Provided");
  }
  const { state } = useFormContext;
  return (
    <Box
      sx={{
        p: 3,
        borderRadius: 3,
        backgroundColor: "#fff",
        boxShadow: 3,
        mt: 2,
      }}
    >
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mb: 2, color: "#333" }}
      >
        Personal Details
      </Typography>

      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
        <Typography>
          <strong>Name:</strong> {state.name}
        </Typography>
        <Typography>
          <strong>Email:</strong> {state.email}
        </Typography>
        <Typography>
          <strong>Phone:</strong> {state.phone}
        </Typography>
        <Typography>
          <strong>Password:</strong> {state.password}
        </Typography>
        <Typography>
          <strong>Guardian:</strong> {state.guardian}
        </Typography>
        <Typography>
          <strong>Gender:</strong> {state.gender}
        </Typography>
        <Typography>
          <strong>Qualification:</strong> {state.qualification}
        </Typography>
      </Box>
      <Divider sx={{ my: 3 }} />
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mb: 2, color: "#333" }}
      >
        Address
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
        <Typography>
          <strong>Name:</strong> {state.name}
        </Typography>
        <Typography>
          <strong>Guardian:</strong> {state.guardian}
        </Typography>
        <Typography>
          <strong>Post Office:</strong> {state.postoffice}
        </Typography>
        <Typography>
          <strong>Police Station:</strong> {state.policeStation}
        </Typography>
        <Typography>
          <strong>City:</strong> {state.city}
        </Typography>
        <Typography>
          <strong>State:</strong> {state.states}
        </Typography>
        <Typography>
          <strong>Nationality:</strong> {state.nationality}
        </Typography>
        <Typography>
          <strong>Pincode:</strong> {state.pincode}
        </Typography>
      </Box>

      <Box sx={{ mt: 3 }}>
        <StepNavigation />
      </Box>
    </Box>
  );
};

export default Review;
