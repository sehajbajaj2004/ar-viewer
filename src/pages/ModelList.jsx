import { useNavigate } from "react-router-dom";

const models = [
  { id: "car", name: "car", path: "./models/car_mini.glb" },
];

export default function ModelList() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Select a 3D Model</h2>
      <ul>
        {models.map((model) => (
          <li key={model.id} style={{ margin: "10px 0" }}>
            <button onClick={() => navigate(`/model/${model.id}`)}>
              {model.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
