import type { SxProps } from "@mui/material"

import { MAIN_PAGE_BG } from "../../constants/colors"

const container: (bgColor?: "primary" | "secondary") => SxProps = (
  bgColor?: "primary" | "secondary"
) => ({
  position: "relative",
  display: "flex",
  flex: 1,
  height: "100vh",
  maxHeight: "100vh",
  overflow: "auto",
  minWidth: "750px"
})

export default {
  container
}