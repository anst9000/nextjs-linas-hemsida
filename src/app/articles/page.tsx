import { type SanityDocument } from "next-sanity"
import Link from "next/link"

import ImageComponent from "@/app/_components/image-component"
import { client } from "@/sanity/client"

const ARTICLES_QUERY = `*[
  _type == "article"
  && defined(slug.current)
]|order(publishedAt asc)[0...12]{_id, heading, excerpt, content, buttonText, slug, publishedAt, image, imageAlt}`

const options = { next: { revalidate: 30 } }

export default async function IndexPage() {
  const articles = await client.fetch<SanityDocument[]>(
    ARTICLES_QUERY,
    {},
    options
  )

  console.log("--> articles", articles)

  return (
    <main className="">
      <h1 className="">Articles</h1>
      <ul className="">
        {articles.map((article) => (
          <li className="" key={article._id}>
            <Link href={`/article/${article.slug.current}`}>
              <h2 className="">{article.heading}</h2>
              <ImageComponent
                image={article.image}
                imageAlt={article.imageAlt}
              />
              {/* <Image
                src={article.image.asset._ref}
                alt={article.heading}
                width={200}
                height={200}
              /> */}
              <p>{new Date(article.publishedAt).toLocaleDateString()}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
