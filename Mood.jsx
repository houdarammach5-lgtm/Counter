function MoodSelector({ onSelect }) {
  const moods = [
    { label: "😊 Heureux", value: "Heureux", color: "#ffeb3b" },
    { label: "😴 Fatigué", value: "Fatigué", color: "#81d4fa" },
    { label: "😡 Stressé", value: "Stressé", color: "#ef9a9a" },
    { label: "😎 Motivé", value: "Motivé", color: "#a5d6a7" },
  ];

  return (
    <div
      style={{
        backgroundColor: "lightblue",
        height: "150px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        border: "0",
      }}
    >
      <div>
        {moods.map((mood) => (
          <button
            key={mood.value}
            style={{
              backgroundColor: mood.color,
              margin: "5px",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
            onClick={() => onSelect(mood.value)} 
          >
            {mood.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;
