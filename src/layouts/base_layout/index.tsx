import { Stack } from "@mui/material"
import Box from "@mui/material/Box"
import { JSX } from "react"

import { AppContextProvider, useAppContext } from "@contexts/app_context"

import styles from "./styles"
export default function BaseLayout({
  children,
  bgColor
}: {
  children: JSX.Element | JSX.Element[]
  bgColor?: "primary" | "secondary"
}) {
  return (
    <AppContextProvider>
      <Box
        sx={styles.container(bgColor)}
        className="bg-gradient-to-b from-shop-light-gray to-white"
      >
        <Stack width={"100%"}>{children}</Stack>
      </Box>
    </AppContextProvider>
  )
}