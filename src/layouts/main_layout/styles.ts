import type { SxProps } from "@mui/material"

const contextContainer: SxProps = {
  display: "flex",
  flexDirection: "row",
  flex: 1,
  width: "100%"
}

const contentAreaContainer: SxProps = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
  width: "100%"
}

const mainContent: SxProps = {
  flexGrow: 1,
  width: "100%",
  overflow: "auto",
  px: 0,
  py: 0
}

export default {
  contextContainer,
  contentAreaContainer,
  mainContent
}