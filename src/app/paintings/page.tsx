import { type SanityDocument } from "next-sanity"
import Link from "next/link"

import ImageComponent from "@/app/_components/image-component"
import { client } from "@/sanity/client"

const GALLERY_QUERY = `*[
  _type == "gallery"
  && defined(slug.current)
]|order(publishedAt asc)[0...12]{_id, imageName, slug, publishedAt, image, imageAlt}`

const options = { next: { revalidate: 30 } }

export default async function IndexPage() {
  const gallery = await client.fetch<SanityDocument[]>(
    GALLERY_QUERY,
    {},
    options
  )

  console.log("--> gallery", gallery)

  return (
    <main className="">
      <h1 className="">Gallery</h1>
      <ul className="">
        {gallery.map((painting) => (
          <li className="" key={painting._id}>
            <Link href={`/painting/${painting.slug.current}`}>
              <h2 className="">{painting.heading}</h2>
              <ImageComponent
                image={painting.image}
                imageAlt={painting.imageAlt}
              />
              {/* <Image
                src={painting.image.asset._ref}
                alt={painting.heading}
                width={200}
                height={200}
              /> */}
              <p>{new Date(painting.publishedAt).toLocaleDateString()}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
