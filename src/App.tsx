import { useCounterStore } from "./store/counterStore"

function App() {
  const count = useCounterStore((state) => state.count)
  const increment = useCounterStore((state) => state.increment)
  const decrement = useCounterStore((state) => state.decrement)
  const reset = useCounterStore((state) => state.reset)

  return (
    <div style={styles.container}>
      <h1 style={styles.title}> Counter </h1>

      <div style={styles.box}>
        <button style={styles.button} onClick={decrement}>−</button>
        <span style={styles.count}>{count}</span>
        <button style={styles.button} onClick={increment}>+</button>
      </div>

      <button style={styles.reset} onClick={reset}>Reset</button>
    </div>
  )
}

export default App

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    background: "#020617",
    color: "white",
  },
  title: {
    marginBottom: "20px",
  },
  box: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    background: "#1e293b",
    padding: "20px 30px",
    borderRadius: "14px",
  },
  count: {
    fontSize: "32px",
    minWidth: "60px",
    textAlign: "center" as const,
  },
  button: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
  },
  reset: {
    marginTop: "20px",
    padding: "10px 25px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
}
