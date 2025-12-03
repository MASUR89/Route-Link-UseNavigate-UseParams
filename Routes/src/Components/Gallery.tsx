import { Link } from "react-router-dom"

const images = [
  { id: 1, url: "https://picsum.photos/300?1" },
  { id: 2, url: "https://picsum.photos/300?2" },
  { id: 3, url: "https://picsum.photos/300?3" },
]

const Gallery = () => {
  return (
    <div>
      <h2>Gallery</h2>
      <div className="flex gap-4">
        {images.map(img => (
          <Link key={img.id} to={`/image/${img.id}`}>
            <img src={img.url} width="150" />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Gallery
