import { Box, InputBase } from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import { PRIMARY,  } from "@constants/colors"

export default function SearchBar() {
  return (
    <Box
      sx={{
        backgroundColor: PRIMARY,
        opacity: 0.9,
        py: 5,
        display: "flex",
        justifyContent: "center"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          backgroundColor: "#fff",
          borderRadius: "30px",
          px: 3,
          py: 1,
          width: "60%"
        }}
      >
        <SearchIcon sx={{ mr: 1 }} />
        <InputBase
          placeholder="Try our new chat bot at the bottom right of the page!"
          fullWidth
        />
      </Box>
    </Box>
  )
}