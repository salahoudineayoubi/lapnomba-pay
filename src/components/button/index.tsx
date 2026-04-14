import React from "react";
import Button from "@mui/material/Button";
import { PRIMARY } from "@constants/colors";

interface CustomButtonProps extends React.ComponentProps<typeof Button> {
}
const CustomButton: React.FC<CustomButtonProps> = ({ sx, ...props }) => (
  <Button
    variant="contained"
    sx={{
      backgroundColor: PRIMARY,
      color: "#fff",
      textTransform: "none",
      boxShadow: "none",
      "&:hover": {
        backgroundColor: PRIMARY,
        opacity: 0.9,
      },
      ...sx,
    }}
    {...props}
  />
);

export default CustomButton;