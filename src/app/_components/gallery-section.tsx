import GalleryImage from "@/app/_components/gallery-image"

const galleryImages = [
  {
    id: 1,
    src: "images/bild1.jpg",
    alt: "En bild 1",
  },
  {
    id: 2,
    src: "images/bild2.jpg",
    alt: "En bild 2",
  },
  {
    id: 3,
    src: "images/bild3.jpg",
    alt: "En bild 3",
  },
]

const GallerySection = () => {
  return (
    <div className="gallery">
      {galleryImages.map((image) => (
        <GalleryImage key={image.id} image={image} />
      ))}

      <div className="gallery__text-area">
        <span className="gallery__text-area__text">
          {" "}
          Här samlar jag mina målningar och teckningar.{" "}
        </span>

        <a href="" className="button button--inverted">
          Till mina illustrationer
        </a>
      </div>
    </div>
  )
}

export default GallerySection
