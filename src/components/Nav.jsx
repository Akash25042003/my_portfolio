import { Link } from "react-router-dom"

const Nav = () => {
    let nav_heading=[
        {
            "heading":"Home",
            "link":"#"
        },
        {
            "heading":"About",
            "link":"#about"

        },
        {
            "heading":"Skills",
            "link":"#skills"

        },
         {
            "heading":"Projects",
            "link":"#project"

        },
         {
            "heading":"Contact",
            "link":"#contact"

        }]
  return (
         <nav className="navbar navbar-expand-lg bg-dark navigation" style={{ width: "100vw", position: "fixed", zIndex: 1 }} >
        <div className="container-fluid nav-bar" style={{ borderBottom: "1px solid white" }} >
          <Link className="navbar-brand myportfolio fs-2" to="/admin-login" style={{ color: "#ff6f61" }} > My portfolio </Link>
          <button className="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation" >
            <span className="navbar-toggler-icon d-flex justify-content-center align-item togg">
              <span className="menu">
                <i className="fas fa-bars"></i>
              </span>
            </span>
          </button>
          <div className="collapse navbar-collapse" id="navbarText">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-4">
                {nav_heading.map((item,index)=>(
                <li className='"nav-items' key={index}>
                    <a className="nav-link active nav-key fw-semibold" aria-current="page" href={`${item.link}`}>
                        {item.heading}
                    </a>
                </li>
                ))}
            </ul>
            <div className="d-flex flex-row gap-5 p-2" style={{ marginRight: "40px" }}>
              <a
                href="https://github.com/Akash25042003"
                className="fs-5 text-white nav-icon d-flex justify-content-center align-items-center"
              >
                <i className="fa-brands fa-github nav-image"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/akash1225/"
                className="fs-5 text-white nav-icon d-flex justify-content-center align-items-center"
              >
                <i className="fa-brands fa-linkedin nav-image"></i>
              </a>
              <a
                href="mailto:akashakash93161@gmail.com?subject=Hello%20there!"
                className="fs-5 text-white nav-icon d-flex justify-content-center align-items-center"
              >
                <i className="fa-solid fa-square-envelope nav-image"></i>
              </a>
            </div>
          </div>
        </div>
      </nav>
  )
}

export default Nav