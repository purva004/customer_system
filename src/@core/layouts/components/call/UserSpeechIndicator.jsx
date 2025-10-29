import React from "react";

const UserSpeechIndicator = ({ isSpeaking }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
      <div
        style={{
          width: "20px",
          height: "20px",
          backgroundColor: isSpeaking ? "#007bff" : "#6c757d",
          marginRight: "10px",
          borderRadius: "50%",
          border: isSpeaking ? "3px solid #ffffff" : "2px solid #ffffff",
          animation: isSpeaking ? "pulse 1.5s infinite" : "none",
        }}
      />
      <p style={{ color: "white", margin: 0, fontWeight: "bold" }}>
        🎤 {isSpeaking ? "You are speaking..." : "Speak now"}
      </p>
      <style jsx>{`
        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.7;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default UserSpeechIndicator;