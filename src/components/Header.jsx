import { AppBar, Toolbar, Typography, Box } from "@mui/material";

function Header({ rates }) {
  const usdToUah = 1 / rates.USD;
  const eurToUah = 1 / rates.EUR;

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Currency Converter
        </Typography>

        <Box>
          <Typography>USD: {usdToUah.toFixed(2)} UAH</Typography>
          <Typography>EUR: {eurToUah.toFixed(2)} UAH</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
