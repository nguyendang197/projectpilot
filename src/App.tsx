import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import ActivitiesPage from "./activities/ActivitiesPage";
import "./App.css";
import FormsPage from "./forms/FormsPage";
import GreeterPage from "./greeter/GreeterPage";
import ProjectsPage from "./projects/ProjectsPage";
import NotFoundPage from "./not-found/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <div className="navbar">
        <div className="navbar-links">
          <div className="nav-button">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
          </div>
          <div className="nav-button">
            <NavLink
              to="/projects"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Projects
            </NavLink>
          </div>
          <div className="nav-button">
            <NavLink
              to="/activities"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Activities
            </NavLink>
          </div>
          <div className="nav-button">
            <NavLink
              to="/forms"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Forms
            </NavLink>
          </div>
        </div>
      </div>

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={<GreeterPage first="Nguyen" last="Dang" />}
          />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/forms" element={<FormsPage />} />
          <Route path="/*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
