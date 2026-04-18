import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import logo from "@assets/logo.jpeg";
import SearchBar from "@pages/home/sub_components/SearchBar";
import CustomButton from "@components/button";
import { Link as RouterLink } from "react-router-dom";
import { HEADER_BG } from "@constants/colors";

export default function Header() {
  return (
    <>
      <AppBar
        position="static"
        sx={{ backgroundColor: HEADER_BG }}
        elevation={0}
      >
        <Toolbar>
          <Box component={RouterLink} to="/"></Box>

          <Box
            component="img"
            src={logo}
            alt="logo"
            sx={{ width: 40, height: 40, mr: 1 }}
          />

          <Typography variant="h6" sx={{ flexGrow: 1 }} color="primary.main">
            lapnomba
          </Typography>
          <Box>
            <Button component={RouterLink} to="/talent" color="primary">
              Lapnomba Talent Cloud
            </Button>

            <Button component={RouterLink} to="/community" color="primary">
              L apnomba Community
            </Button>

            <Button component={RouterLink} to="/categories" color="primary">
              Cathegories
            </Button>
          </Box>

          <CustomButton sx={{ ml: 2 }}>Sign In</CustomButton>
        </Toolbar>
      </AppBar>
      
      <SearchBar />
    </>
  );
}
