import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Edit_nav = () => {
  const navigate = useNavigate();

  const nav_heading = [
    { heading: "Home", link: "/admin" },
    { heading: "About", link: "/admin/about" },
    { heading: "Skills", link: "/admin/skills" },
    { heading: "Projects", link: "/admin/projects" },
    { heading: "Messages", link: "/admin/messages" },
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/admin-login"); // redirect to login page
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg bg-dark navigation"
      style={{ width: "100vw", position: "fixed", zIndex: 1 }}
    >
      <div
        className="container-fluid nav-bar"
        style={{ borderBottom: "1px solid white" }}
      >
        <button
          className="navbar-toggler custom-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarAdmin"
          aria-controls="navbarAdmin"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon d-flex justify-content-center align-item togg">
            <span className="menu">
              <i className="fas fa-bars"></i>
            </span>
          </span>
        </button>

        <div className="collapse navbar-collapse" id="navbarAdmin">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-4">
            {nav_heading.map((item, index) => (
              <li className="nav-item" key={index}>
                <Link
                  className="nav-link active nav-key fw-semibold text-light"
                  to={item.link}
                >
                  {item.heading}
                </Link>
              </li>
            ))}
          </ul>

          {/* ✅ Sign Out Button */}
          <button
            onClick={handleLogout}
            className="btn btn-outline-light fw-semibold "
            style={{ marginRight: "20px" }}
          >
            <i className="fa-solid fa-right-from-bracket text_overflow me-2"></i> Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Edit_nav;
