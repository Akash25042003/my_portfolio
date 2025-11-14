import { createBrowserRouter } from "react-router-dom";
import Admin_login from "../pages/Admin_login";
import App from "../App";
import Portfolio from "../pages/Portfolio";
import Edit from "../pages/Edit";
import Edit_Home from "../components/Edit_Home";
import Edit_about from "../components/Edit_about";
import Edit_skills from "../components/Edit_skills";
import Messages from "../components/Messages";
import ProtectedRoute from "../components/ProtectedRoute";

// ✅ New project route components
import ProjectsList from "../pages/ProjectsList";
import AddProject from "../pages/Addproject";
import EditProject from "../pages/EditProject";

const path = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Portfolio /> },
      { path: "admin-login", element: <Admin_login /> },
      {
        path: "admin",
        element: (
          <ProtectedRoute>
            <Edit />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Edit_Home /> },
          { path: "about", element: <Edit_about /> },
          { path: "skills", element: <Edit_skills /> },

          // ✅ Updated Project Routes
          { path: "projects", element: <ProjectsList /> },
          { path: "projects/add", element: <AddProject /> },
          { path: "projects/edit/:id", element: <EditProject /> },

          { path: "messages", element: <Messages /> },
        ],
      },
    ],
  },
]);

export default path;
