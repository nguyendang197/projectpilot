import "./App.css";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { useContext, useState } from "react";
import { ThemeContext } from "./contexts/ThemeContext";
import ActivitiesPage from "./pages/activities/ActivitiesPage";
import FormsPage from "./pages/forms/FormsPage";
import GreeterPage from "./pages/greeter/GreeterPage";
import ProjectsPage from "./pages/projects/ProjectsPage";
import ReduxDemoPage from "./pages/redux-demo/ReduxDemoPage";
import NotFoundPage from "./pages/not-found/NotFoundPage";
import ApiDemoPage from "./pages/api-demo/ApiDemoPage";
import ContextDemoPage from "./pages/context-demo/ContextDemoPage";
import ReducerDemoPage from "./pages/reducer-demo/ReducerDemoPage";
import ContextReducerDemoPage from "./pages/context-reducer-demo/ContextReducerDemoPage";

function App() {
  const themes = useContext(ThemeContext);
  const [theme, setTheme] = useState("light");

  const changeTheme = () => {
    if (theme === "light") setTheme("dark");
    if (theme === "dark" || !theme) setTheme("light");
  };

  return (
    <BrowserRouter>
      <div
        id="app"
        style={{
          backgroundColor: themes[theme].background,
          color: themes[theme].foreground,
        }}
      >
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
            <div className="nav-button">
              <NavLink
                to="/context-demo"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Context Demo
              </NavLink>
            </div>
            <div className="nav-button">
              <NavLink
                to="/reducer-demo"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Reducer Demo
              </NavLink>
            </div>
            <div className="nav-button">
              <NavLink
                to="/context-reducer-demo"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Context + Reducer Demo
              </NavLink>
            </div>
            <div className="nav-button">
              <NavLink
                to="/api-demo"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                API Demo
              </NavLink>
            </div>
          </div>
        </div>
        <div className="theme-button">
          <button onClick={changeTheme}>Change theme</button>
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
            <Route path="/context-demo" element={<ContextDemoPage />} />
            <Route path="/reducer-demo" element={<ReducerDemoPage />} />
            <Route
              path="/context-reducer-demo"
              element={<ContextReducerDemoPage />}
            />
            <Route path="/api-demo" element={<ApiDemoPage />} />
            <Route path="/*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
