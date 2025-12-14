import Link from "next/link"

const Header = () => {
  return (
    <header className="site-header">
      <span className="logotype">Lina Malm</span>
      <nav className="menu">
        <ul className="menu__menulist">
          {/* "hem" | "illustrationer" | "artiklar" | "om-mig" | "kontakt" */}
          <Link href={"/"}>
            <li className={"menu__list-item menu__list-item--current"}>Hem</li>
          </Link>
          <Link href={"/paintings"}>
            <li className={"menu__list-item menu__list-item--current"}>
              Illustrationer
            </li>
          </Link>
          <Link href={"/articles"}>
            <li className={"menu__list-item menu__list-item--current"}>
              Artiklar
            </li>
          </Link>
          <Link href={"/"}>
            <li className={"menu__list-item menu__list-item--current"}>
              Om mig
            </li>
          </Link>
          <Link href={"/projects"}>
            <li className={"menu__list-item menu__list-item--current"}>
              Kontakt
            </li>
          </Link>
        </ul>
      </nav>
    </header>
  )
}

export default Header
