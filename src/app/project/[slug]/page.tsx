import { client } from "@/sanity/client"
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url"
import { PortableText, type SanityDocument } from "next-sanity"
import Link from "next/link"

const PROJECT_QUERY = `*[_type == "project" && slug.current == $slug][0]`

const { projectId, dataset } = client.config()
const urlFor = (source: SanityImageSource) =>
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null

const options = { next: { revalidate: 30 } }

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const project = await client.fetch<SanityDocument>(
    PROJECT_QUERY,
    await params,
    options
  )
  const projectImageUrl = project.image
    ? urlFor(project.image)?.width(550).height(310).url()
    : null

  console.log("--> project", project)

  return (
    <main className="container mx-auto min-h-screen max-w-3xl p-8 flex flex-col gap-4">
      <Link href="/" className="hover:underline">
        ← Back to projects
      </Link>
      {projectImageUrl && (
        <img
          src={projectImageUrl}
          alt={project.imageAlt}
          className="aspect-video rounded-xl"
          width="550"
          height="310"
        />
      )}
      <h1 className="text-4xl font-bold mb-8">{project.heading}</h1>
      <div>{project.content}</div>
      <div className="prose">
        <p>Published: {new Date(project.publishedAt).toLocaleDateString()}</p>
        {Array.isArray(project.body) && <PortableText value={project.body} />}
      </div>
    </main>
  )
}
