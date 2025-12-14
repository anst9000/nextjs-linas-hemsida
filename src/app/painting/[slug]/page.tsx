import { client } from "@/sanity/client"
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url"
import { PortableText, type SanityDocument } from "next-sanity"
import Link from "next/link"

const PAINTING_QUERY = `*[_type == "painting" && slug.current == $slug][0]`

const { projectId, dataset } = client.config()
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null

const options = { next: { revalidate: 30 } }

export default async function PaintingPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const painting = await client.fetch<SanityDocument>(
    PAINTING_QUERY,
    await params,
    options
  )
  const paintingImageUrl = painting.image
    ? urlFor(painting.image)?.width(550).height(310).url()
    : null

  return (
    <main className="container mx-auto min-h-screen max-w-3xl p-8 flex flex-col gap-4">
      <Link href="/" className="hover:underline">
        ← Back to paintings
      </Link>
      {paintingImageUrl && (
        <img
          src={paintingImageUrl}
          alt={painting.title}
          className="aspect-video rounded-xl"
          width="550"
          height="310"
        />
      )}
      <h1 className="text-4xl font-bold mb-8">{painting.title}</h1>
      <div className="prose">
        <p>Published: {new Date(painting.publishedAt).toLocaleDateString()}</p>
        {Array.isArray(painting.body) && <PortableText value={painting.body} />}
      </div>
    </main>
  )
}
