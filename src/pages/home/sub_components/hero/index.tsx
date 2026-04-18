import { Box, Typography } from "@mui/material"
import CustomButton from "@components/button"
import styles from "./styles"

const questions = [
  "What is Lapnomba Pay?",
  "Do I need to sign a new contract to use Lapnomba Pay?",
  "When do I get paid?",
  "Where can I view my invoices?",
  "How do I change my payout method?"
]

export default function Hero() {
  return (
    <Box sx={styles.container}>

      <Typography variant="body2" sx={styles.breadcrumb}>
        Lapnomba Talent Cloud Support &gt; Payments &gt; Lapnomba Pay
      </Typography>

      <Box sx={styles.header}>
        <Typography variant="h3">
          Lapnomba Pay
        </Typography>

        <CustomButton>
          Follow
        </CustomButton>
      </Box>

      <Box sx={styles.questionsContainer}>
        {questions.map((q, i) => (
          <Typography
            key={i}
            sx={styles.question}
          >
            {q}
          </Typography>
        ))}
      </Box>

    </Box>
  )
}