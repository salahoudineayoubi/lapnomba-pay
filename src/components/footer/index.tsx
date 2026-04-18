import { Box, Typography, IconButton } from "@mui/material";
import { FOOTER_BG } from "@constants/colors";

import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import YouTubeIcon from "@mui/icons-material/YouTube";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: FOOTER_BG,
        py: 3,
        px: 5,
        mt: 5,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Typography variant="body2" sx={{ color: "primary.main" }}>
        © Lapnomba Talent Cloud Support
      </Typography>

      <Box>
        <IconButton sx={{ color: "primary.main" }}>
          <FacebookIcon />
        </IconButton>

        <IconButton sx={{ color: "primary.main" }}>
          <XIcon />
        </IconButton>

        <IconButton sx={{ color: "primary.main" }}>
          <YouTubeIcon />
        </IconButton>
      </Box>
    </Box>
  );
}