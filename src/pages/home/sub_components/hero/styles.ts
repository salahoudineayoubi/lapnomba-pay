import { Theme } from "@mui/material/styles"

const styles = {
  container: {
    px: 10,
    py: 5
  },

  breadcrumb: (theme: Theme) => ({
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(2)
  }),

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  title: {
  
  },

  questionsContainer: {
    marginTop: 4
  },

  question: (theme: Theme) => ({
    color: theme.palette.primary.main,
    marginBottom: theme.spacing(2),
    cursor: "pointer",
    transition: "0.3s",

    "&:hover": {
      textDecoration: "none" 
    }
  })
}

export default styles