import SideMenu from "./components/SideMenu";
import { Routes, Route } from "react-router";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import ResumePage from "./pages/resume";
import SkillsPage from "./pages/skills";
import ContactPage from "./pages/contact";
import NotFound from "./pages/notfound";

const App = () => {
  return (
    <main className="flex flex-col justify-center bg-gray-50 md:flex-row">
      <SideMenu />
      <section className="p-4 flex-1">
        <Routes>
          <Route
            path="/"
            Component={HomePage}
          />
          <Route
            path="/about"
            Component={AboutPage}
          />
          <Route
            path="/resume"
            Component={ResumePage}
          />
          <Route
            path="/skills"
            Component={SkillsPage}
          />
          <Route
            path="/contact"
            Component={ContactPage}
          />
          <Route
            path="*"
            Component={NotFound}
          />
        </Routes>
      </section>
    </main>
  );
};

export default App;
