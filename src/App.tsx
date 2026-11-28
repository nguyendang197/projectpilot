import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";
import ActivitiesPage from "./pages/activities/ActivitiesPage";
import FormsPage from "./pages/forms/FormsPage";
import GreeterPage from "./pages/greeter/GreeterPage";
import ProjectsPage from "./pages/projects/ProjectsPage";
import ReduxDemoPage from "./pages/redux-demo/ReduxDemoPage";
import NotFoundPage from "./pages/not-found/NotFoundPage";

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
          <div className="nav-button">
            <NavLink
              to="/redux-demo"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Redux Demo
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
          <Route path="/redux-demo" element={<ReduxDemoPage />} />
          <Route path="/*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
