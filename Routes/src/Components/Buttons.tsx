import { useNavigate } from "react-router-dom"

const Buttons = () => {
  const navigate = useNavigate()

  return (
    <div>
      <h1>Buttons Page</h1>
      <button onClick={() => navigate("/gallery")}>Go to Gallery</button>
      <button onClick={() => alert("Button 2 clicked!")}>Button 2</button>
    </div>
  )
}

export default Buttons