import React from "react";
import Button from "@mui/material/Button";
import { PRIMARY, MAIN_PAGE_BG } from "@constants/colors";

interface CustomButtonProps extends React.ComponentProps<typeof Button> {
  component?: React.ElementType;
  to?: string;
}
const CustomButton: React.FC<CustomButtonProps> = ({ sx, ...props }) => (
  <Button
    variant="contained"
    sx={{
      backgroundColor: PRIMARY,
      color: MAIN_PAGE_BG,
      textTransform: "none",
      boxShadow: "none",
      "&:hover": {
        backgroundColor: PRIMARY,
        opacity: 0.8,
      },
      ...sx,
    }}
    {...props}
  />
);

export default CustomButton;
