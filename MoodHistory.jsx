function MoodHistory({ history, onClear, onReset }) {
  const moodColors = {
    Heureux: "#ffeb3b",
    Fatigué: "#81d4fa",
    Stressé: "#ef9a9a",
    Motivé: "#a5d6a7",
    Neutre: "#dcdcdc",
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
        padding: "20px",
        borderRadius: "15px",
        width: "80%",
        margin: "20px auto",
        boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
        textAlign: "center",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>🔄 Historique des humeurs</h3>

      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={onClear}
          style={{
            padding: "8px 15px",
            backgroundColor: "#ff7f7f",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            margin: "0 5px",
          }}
        >
          Effacer l'historique 🗑️
        </button>

        <button
          onClick={onReset}
          style={{
            padding: "8px 15px",
            backgroundColor: "#7fccff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            margin: "0 5px",
          }}
        >
          Réinitialiser 🔄
        </button>
      </div>

      <div>
        {history.length === 0 ? (
          <p style={{ opacity: 0.7 }}>Aucune humeur 😶</p>
        ) : (
          history.map((mood, index) => (
            <span
              key={index}
              style={{
                backgroundColor: moodColors[mood],
                padding: "8px 12px",
                margin: "6px",
                borderRadius: "8px",
                display: "inline-block",
                fontWeight: "600",
              }}
            >
              {mood}
            </span>
          ))
        )}
      </div>
    </div>
  );
}

export default MoodHistory;
