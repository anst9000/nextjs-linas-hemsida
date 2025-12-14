import { type SanityDocument } from "next-sanity"
import Link from "next/link"

import ImageComponent from "@/app/_components/image-component"
import { client } from "@/sanity/client"

const PROJECTS_QUERY = `*[
  _type == "project"
  && defined(slug.current)
]|order(publishedAt asc)[0...12]{_id, heading, content, slug, publishedAt, image, imageAlt}`

const options = { next: { revalidate: 30 } }

export default async function IndexPage() {
  const projects = await client.fetch<SanityDocument[]>(
    PROJECTS_QUERY,
    {},
    options
  )

  console.log("--> projects", projects)

  return (
    <main className="">
      <h1 className="">Projects</h1>
      <ul className="">
        {projects.map((project) => (
          <li className="" key={project._id}>
            <Link href={`/project/${project.slug.current}`}>
              <h2 className="">{project.heading}</h2>
              <ImageComponent
                image={project.image}
                imageAlt={project.imageAlt}
              />
              {/* <Image
                src={project.image.asset._ref}
                alt={project.heading}
                width={200}
                height={200}
              /> */}
              <p>{new Date(project.publishedAt).toLocaleDateString()}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
