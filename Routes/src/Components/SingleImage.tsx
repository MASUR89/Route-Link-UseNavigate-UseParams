import { useParams, useNavigate } from "react-router-dom"

const SingleImage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div>
      <h1>Selected Image #{id}</h1>
      <img src={`https://picsum.photos/400?random=${id}`} />
      <br /><br />
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  )
}

export default SingleImage
