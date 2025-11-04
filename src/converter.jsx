import { useState, useEffect } from "react";

export default function Converter() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("INR");
  const [toCurrency, setToCurrency] = useState("USD");
  const [rate, setRate] = useState(null);
  const [result, setResult] = useState(null);
  const [rotating, setRotating] = useState(false);

  useEffect(() => {
    if (fromCurrency && toCurrency) {
      fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
        .then((res) => res.json())
        .then((data) => setRate(data.rates[toCurrency]))
        .catch((err) => console.error("Error fetching rates:", err));
    }

    if (fromCurrency === toCurrency) {
      setRate(1);
    }

    if (!fromCurrency || !toCurrency) {
      setRate(null);
    }
  }, [fromCurrency, toCurrency]);

  // ✅ Prevent negative amounts
  const handleAmountChange = (e) => {
    const value = Number(e.target.value);
    if (value < 0) {
      setAmount(0);
    } else {
      setAmount(value);
    }
  };

  // Calculate conversion
  useEffect(() => {
    if (rate) {
      setResult((amount * rate).toFixed(2));
    }
  }, [rate, amount]);

  // Swap currencies with animation
  const handleSwap = () => {
    setRotating(true);
    setTimeout(() => {
      setFromCurrency(toCurrency);
      setToCurrency(fromCurrency);
      setRotating(false);
    }, 400);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Currency Converter</h2>

        <div style={styles.row}>
          <input
            type="number"
            value={amount}
            onChange={handleAmountChange}
            style={styles.input}
          />

          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            style={styles.select}
          >
            <option>USD</option>
            <option>INR</option>
            <option>EUR</option>
            <option>AED</option>
            <option>JPY</option>
          </select>

          <button
            onClick={handleSwap}
            style={{
              ...styles.swapButton,
              transform: rotating ? "rotate(360deg)" : "rotate(180deg)",
            }}
          >
            ⇄
          </button>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            style={styles.select}
          >
            <option>USD</option>
            <option>INR</option>
            <option>EUR</option>
            <option>AED</option>
            <option>JPY</option>
          </select>
        </div>

        {result && (
          <h3 style={styles.result}>
            {amount} {fromCurrency} = {result} {toCurrency}
          </h3>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    background:
      "linear-gradient(135deg, rgba(32, 161, 177, 0.9), rgba(210,255,245,0.9))",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "rgba(255, 255, 255, 0.25)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "20px",
    padding: "40px 30px",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
    width: "380px",
    textAlign: "center",
    transition: "all 0.3s ease",
  },
  heading: {
    color: "#222",
    marginBottom: "20px",
    fontWeight: "600",
    fontFamily: "system-ui, -apple-system",
  },
  row: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    marginTop: "10px",
  },
  input: {
    width: "90px",
    padding: "10px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.5)",
    background: "rgba(255,255,255,0.3)",
    outline: "none",
    textAlign: "center",
    fontWeight: "500",
  },
  select: {
    padding: "10px",
    borderRadius: "12px",
    border: "1px solid rgba(255,255,255,0.5)",
    background: "rgba(255,255,255,0.3)",
    outline: "none",
    cursor: "pointer",
    fontWeight: "500",
  },
  swapButton: {
    background: "rgba(255,255,255,0.3)",
    border: "none",
    borderRadius: "50%",
    cursor: "pointer",
    fontSize: "22px",
    padding: "10px 12px",
    color: "#111",
    boxShadow: "0 0 10px rgba(255,255,255,0.5)",
    transition: "all 0.4s ease",
  },
  result: {
    marginTop: "25px",
    fontWeight: "600",
    color: "#333",
    fontFamily: "system-ui, -apple-system",
  },
};