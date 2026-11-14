import "./App.css";
import GreeterPage from "./greeter/GreeterPage";
import ProjectsPage from "./projects/ProjectsPage";

function App() {
  return (
    <>
      <GreeterPage first="Nguyen" last="Dang" />
      <ProjectsPage />
    </>
  )
}

export default App;
