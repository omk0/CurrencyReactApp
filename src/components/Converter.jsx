import React, { useState } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Card,
  CardContent,
  Grid,
} from "@mui/material";

const currencies = ["UAH", "USD", "EUR"];
const DECIMALS = 2;

function Converter({ rates }) {
  const [currency1, setCurrency1] = useState("USD");
  const [currency2, setCurrency2] = useState("UAH");

  const convert = (amount, from, to) => {
    const base = amount / rates[from];
    return round(base * rates[to]);
  };

  const round = (num) => Number(num.toFixed(DECIMALS));

  const [amount1, setAmount1] = useState(1);
  const [amount2, setAmount2] = useState(convert(1, currency1, currency2));

  const handleAmount1 = (value) => {
    if (value === "") {
      setAmount1("");
      setAmount2("");
      return;
    }

    const val = Number(value);
    setAmount1(val);
    setAmount2(convert(val, currency1, currency2));
  };

  const handleAmount2 = (value) => {
    if (value === "") {
      setAmount1("");
      setAmount2("");
      return;
    }

    const val = Number(value);
    setAmount2(val);
    setAmount1(convert(val, currency2, currency1));
  };

  const handleCurrency1 = (cur) => {
    setCurrency1(cur);
    setAmount2(convert(amount1, cur, currency2));
  };

  const handleCurrency2 = (cur) => {
    setCurrency2(cur);
    setAmount2(convert(amount1, currency1, cur));
  };

  return (
    <Card>
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={8}>
            <TextField
              label="Amount"
              type="number"
              fullWidth
              value={amount1}
              inputProps={{ step: "0.01" }}
              onChange={(e) => handleAmount1(e.target.value)}
            />
          </Grid>

          <Grid item xs={4}>
            <TextField
              select
              fullWidth
              value={currency1}
              onChange={(e) => handleCurrency1(e.target.value)}
            >
              {currencies.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={8}>
            <TextField
              label="Converted"
              type="number"
              fullWidth
              value={amount2}
              inputProps={{ step: "0.01" }}
              onChange={(e) => handleAmount2(e.target.value)}
            />
          </Grid>

          <Grid item xs={4}>
            <TextField
              select
              fullWidth
              value={currency2}
              onChange={(e) => handleCurrency2(e.target.value)}
            >
              {currencies.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}

export default Converter;
