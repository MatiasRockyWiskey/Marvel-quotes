"use client";

import { useState } from "react";

export default function Home() {
  const quotes = [
    "I am Iron Man.",
    "Genius, billionaire, playboy, philanthropist.",
    "Sometimes you gotta run before you can walk.",
    "If we can't protect the Earth, you can be damn sure we'll avenge it.",
    "I love you 3000.",
    "You can take away my house, all my tricks and toys. One thing you can't take away… I am Iron Man.",
    "It's not about how much we lost, it's about how much we have left.",
    "Heroes are made by the paths they choose, not the powers they are graced with.",
    "i want to put a suit of armour around the world",
    "Tony stark built this in a cave! with a box of scraps!"
  ];

  const [currentQuote, setCurrentQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  };

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>🦾 Iron Man Quote Generator</h1>

      <div style={styles.quoteBox}>
        <p style={styles.quote}>"{currentQuote}"</p>
      </div>

      <button onClick={generateQuote} style={styles.button}>
        Generate Quote
      </button>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #7f1d1d, #b91c1c, #facc15)",
    color: "white",
    textAlign: "center",
    padding: "20px",
  },
  title: {
    fontSize: "2.5rem",
    marginBottom: "30px",
    fontWeight: "bold",
  },
  quoteBox: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "30px",
    borderRadius: "15px",
    maxWidth: "600px",
    marginBottom: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },
  quote: {
    fontSize: "1.5rem",
    fontStyle: "italic",
  },
  button: {
    padding: "12px 25px",
    fontSize: "1rem",
    fontWeight: "bold",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#facc15",
    color: "#7f1d1d",
    transition: "0.3s",
  },
};