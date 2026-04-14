
import Box from "@mui/material/Box"

import Container from "@components/container"
import BaseLayout from "@layouts/base_layout"

import styles from "./styles"

export default function MainLayout({
  children,
  HeaderComponent,
  ContextProvider,
  FooterComponent,
  bgColor
}: {
  children:
    | React.ReactNode
    | React.ReactNode[]
    | React.ReactNode
    | React.ReactNode[][]
  HeaderComponent?: () => React.ReactNode | React.ReactNode[]
  FooterComponent?: () => React.ReactNode | React.ReactNode[]
  ContextProvider: (props: {
    children:
      | React.ReactNode
      | React.ReactNode[]
      | React.ReactNode
      | React.ReactNode[][]
  }) => React.ReactNode | React.ReactNode[]
  bgColor?: "primary" | "secondary"
}) {
  return (
    <BaseLayout bgColor={bgColor}>
      <ContextProvider>
        <Box sx={styles.contextContainer}>
          <Box sx={styles.contentAreaContainer}>
            {HeaderComponent ? <HeaderComponent /> : <></>}
            <Box
              sx={(theme) => ({
                width: "100%",
                overflow: "auto!important",
                flex: 1,
                flexGrow: 1,
                transition: theme.transitions.create("margin", {
                  easing: theme.transitions.easing.sharp,
                  duration: theme.transitions.duration.leavingScreen
                }),
                marginLeft: 0,
                p: 0
              })}
            >
              <Container>{children}</Container>
            </Box>
            {FooterComponent ? <FooterComponent /> : <></>}
          </Box>
        </Box>
      </ContextProvider>
    </BaseLayout>
  )
}