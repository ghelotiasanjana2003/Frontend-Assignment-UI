import { useParams } from "react-router-dom";

export default function Page() {
  const { name } = useParams();

  return (
    <div style={{ padding: "40px", fontSize: "24px" }}>
      {name.toUpperCase()} PAGE
    </div>
  );
}
