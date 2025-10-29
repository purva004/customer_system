import AssistantSpeechIndicator from "./call/AssistantSpeechIndicator";
import UserSpeechIndicator from "./call/UserSpeechIndicator";
import Button from "./base/Button";
import VolumeLevel from "./call/VolumeLevel";

const ActiveCallDetail = ({ assistantIsSpeaking, userIsSpeaking, volumeLevel, onEndCallClick }) => {
  return (
    <div>
        <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
          width: "450px",
          height: "280px",
          backgroundColor: "#2c3e50",
        }}
      >
        <UserSpeechIndicator isSpeaking={userIsSpeaking} />
        <AssistantSpeechIndicator isSpeaking={assistantIsSpeaking} />
        <VolumeLevel volume={volumeLevel} />
      </div>
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <Button label="End Call" onClick={onEndCallClick} />
      </div>
    </div>
  );
};

export default ActiveCallDetail;
