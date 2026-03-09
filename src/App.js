import React, { useEffect, useState } from "react";
import { Container, CircularProgress, Box } from "@mui/material";
import Header from "./components/Header";
import Converter from "./components/Converter";

function App() {
  const [rates, setRates] = useState(null);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/UAH")
      .then((res) => res.json())
      .then((data) => {
        setRates(data.rates);
      });
  }, []);

  if (!rates) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm">
      <Header rates={rates} />
      <Converter rates={rates} />
    </Container>
  );
}

export default App;
