import GallerySection from "@/app/_components/gallery-section"
import Image from "next/image"

import "./globals.css"

export default async function IndexPage() {
  return (
    // <main className="">
    //   <h1 className="">Linas hemsida</h1>
    //   <Link href={"/projects"}>
    //     <h2 className="">See all projects</h2>
    //   </Link>
    //   <Link href={"/paintings"}>
    //     <h2 className="">See the gallery</h2>
    //   </Link>
    //   <Link href={"/articles"}>
    //     <h2 className="">Read articles</h2>
    //   </Link>
    // </main>
    <>
      <div className="hero">
        <figure className="hero__image">
          <Image
            src={"/images/herobildMittemellanbred.jpg"}
            fill={true}
            loading="eager"
            alt=""
          />
        </figure>
      </div>

      <div className="ingress">
        <h1>Välkommen till Linas bilder och texter</h1>
      </div>

      <section className="test"></section>

      <GallerySection />

      <div className="above-backgroundforest"></div>

      <div className="backgroundforest">
        {/* <ArticleSection /> */}

        <div className="projects">
          <div className="projects__intro">
            <h2 className="projects__heading">Världar och karaktärer</h2>
            {/* <p className="projects__description">Här kan du läsa om mina projekt och få veta mer och världarna
                        och
                        karaktärerna
                    </p> */}
            {/* <div className="projects__intro__inner">

                    </div> */}
          </div>

          {/* <ProjectSection /> */}
        </div>

        <div className="above-footer"></div>
      </div>
    </>
  )
}
