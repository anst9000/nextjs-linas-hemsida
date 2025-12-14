import { urlFor } from "@/sanity/sanityImageUrl"
import { SanityImageObject } from "@sanity/image-url"

function ImageComponent({
  image,
  imageAlt,
}: {
  image: SanityImageObject
  imageAlt: string
}) {
  return (
    <img
      src={urlFor(image).width(800).fit("max").auto("format").url()}
      alt={imageAlt || "Image"}
    />
  )
}

export default ImageComponent
