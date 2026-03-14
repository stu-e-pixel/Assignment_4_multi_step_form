import { useContext } from "react";
import { FormContext } from "../context/CreateFormContext";
import PersonalInformation from "../component/PersonalInformation";
import Address from "../component/Address";
import Review from "../component/Review";
import { Container, Typography } from "@mui/material";

const MultiStepForm = () => {
  const useFormContext = useContext(FormContext);
  if (!useFormContext) {
    throw new Error("UseContext is not Provided");
  }
  const { state } = useFormContext;
  const renderStep = () => {
    switch (state.step) {
      case 1:
        return <PersonalInformation />;
      case 2:
        return <Address />;
      case 3:
        return <Review />;
      default:
        return <PersonalInformation />;
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 6,
        p: 4,
        backgroundColor: "#ffffff",
        borderRadius: 3,
        boxShadow: 4,
      }}
    >
      <Typography
        variant="h4"
        mb={3}
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          color: "#333",
        }}
      >
        Multi Step Form
      </Typography>

      {renderStep()}
    </Container>
  );
};

export default MultiStepForm;
