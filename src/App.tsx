import ActivitiesPage from "./activities/ActivitiesPage";
import "./App.css";
import FormsPage from "./forms/FormsPage";
import GreeterPage from "./greeter/GreeterPage";
import ProjectsPage from "./projects/ProjectsPage";

function App() {
  return (
    <>
      <GreeterPage first="Nguyen" last="Dang" />
      <ProjectsPage />
      <ActivitiesPage />
      <FormsPage />
    </>
  )
}

export default App;
