function MoodDisplay({ mood }) {
  const moodColors = {
    Heureux: "#ffeb3b",
    Fatigué: "#81d4fa",
    Stressé: "#ef9a9a",
    Motivé: "#a5d6a7",
  };

  const bgColor = moodColors[mood] || "#e0e0e0"; 

  return (
    <div
      style={{
        backgroundColor: bgColor,
        padding: "25px 40px",
        borderRadius: "20px",
        width: "fit-content",
        margin: "30px auto",
        boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
        fontSize: "24px",
        fontWeight: "600",
      }}
    >
      Aujourd’hui, je me sens {mood || "Aucune humeur"} !
    </div>
  );
}

export default MoodDisplay;
