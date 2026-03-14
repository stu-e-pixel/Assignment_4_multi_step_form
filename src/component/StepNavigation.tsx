import React, { useContext } from "react";
import { FormContext } from "../context/CreateFormContext";
import { Box, Button } from "@mui/material";
type StepNavigationProps = {
  onNext?: () => void;
};

const StepNavigation: React.FC<StepNavigationProps> = ({ onNext }) => {
  const useFormContext = useContext(FormContext);
  if (!useFormContext) {
    throw new Error("UseContext is not Provided");
  }
  const { state, dispatch } = useFormContext;
  return (
    <Box mt={3} display="flex" gap={2}>
      {state.step > 1 && (
        <Button
          variant="outlined"
          onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
        >
          Previous
        </Button>
      )}
      {state.step < 3 && (
        <Button
          variant="contained"
          onClick={() => (onNext ? onNext() : dispatch({ type: "NEXT_STEP" }))}
        >
          Next
        </Button>
      )}
      {state.step === 3 && (
        <Button
          variant="contained"
          color="success"
          onClick={() => alert("Form Submitted")}
        >
          Submit
        </Button>
      )}
    </Box>
  );
};

export default StepNavigation;
