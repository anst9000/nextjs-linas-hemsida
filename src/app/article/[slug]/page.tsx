import { client } from "@/sanity/client"
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url"
import { PortableText, type SanityDocument } from "next-sanity"
import Link from "next/link"

const ARTICLE_QUERY = `*[_type == "article" && slug.current == $slug][0]`

const { projectId, dataset } = client.config()
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null

const options = { next: { revalidate: 30 } }

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const article = await client.fetch<SanityDocument>(
    ARTICLE_QUERY,
    await params,
    options
  )
  const articleImageUrl = article.image
    ? urlFor(article.image)?.width(550).height(310).url()
    : null

  console.log("--> article", article)

  return (
    <main className="container mx-auto min-h-screen max-w-3xl p-8 flex flex-col gap-4">
      <Link href="/" className="hover:underline">
        ← Back to articles
      </Link>
      {articleImageUrl && (
        <img
          src={articleImageUrl}
          alt={article.imageAlt}
          className="aspect-video rounded-xl"
          width="550"
          height="310"
        />
      )}
      <h1 className="text-4xl font-bold mb-8">{article.heading}</h1>
      <div>{article.content}</div>
      <div className="prose">
        <p>Published: {new Date(article.publishedAt).toLocaleDateString()}</p>
        {Array.isArray(article.body) && <PortableText value={article.body} />}
      </div>
    </main>
  )
}
