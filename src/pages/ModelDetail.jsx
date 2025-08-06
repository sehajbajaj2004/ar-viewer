import { useParams } from "react-router-dom";
import ModelViewer from "../components/ModelViewer";

const models = {
  car: "/models/car_mini.glb"
};

export default function ModelDetail() {
  const { id } = useParams();
  const modelPath = models[id];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Viewing: {id}</h2>
      <div style={{ width: "500px", height: "500px" }}>
        <ModelViewer modelPath={modelPath} />
      </div>
      <button style={{ marginTop: "20px" }}>See in My Room (AR)</button>
    </div>
  );
}
