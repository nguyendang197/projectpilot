import ActivitiesPage from "./activities/ActivitiesPage";
import "./App.css";
import GreeterPage from "./greeter/GreeterPage";
import ProjectsPage from "./projects/ProjectsPage";

function App() {
  return (
    <>
      <GreeterPage first="Nguyen" last="Dang" />
      <ProjectsPage />
      <ActivitiesPage />
    </>
  )
}

export default App;
