import "@google/model-viewer";

export default function CucumberFieldViewer({
  src = "/models/cucumber-field.glb",
  className = "",
  style,
}) {
  return (
    <model-viewer
      class={className}
      style={{
        width: "100%",
        height: "100%",
        minHeight: 480,
        background: "radial-gradient(circle at center, #f9fbf7 0%, #dfe8dc 72%)",
        ...style,
      }}
      src={src}
      alt="人字架黄瓜种植地块 3D 模型"
      camera-controls
      shadow-intensity="0.85"
      exposure="1"
      environment-image="neutral"
      camera-orbit="35deg 62deg 8.5m"
      field-of-view="30deg"
    />
  );
}
