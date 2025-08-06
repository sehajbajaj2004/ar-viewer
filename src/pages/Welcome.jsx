import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome to AR Viewer</h1>
      <button
        onClick={() => navigate("/models")}
        style={{ fontSize: "1.2rem", padding: "10px 20px" }}
      >
        Start
      </button>
    </div>
  );
}
