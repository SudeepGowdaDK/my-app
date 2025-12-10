// import About from "./Components/About";
// import Contact from "./Components/Contact";
// import Home from "./Components/Home";
 import { Route, Routes } from "react-router-dom";
// import Navbar from "./Components/Navbar";
import Aboutme from "./Components/Aboutme";
import Skills from "./Components/Skills";
import Projects from "./Components/Projects";
import Resume from "./Components/Resume";
import "./assets/Style.css"
    function App() {
  return(
  <div>
    <Resume />
     <Routes>
      <Route path="/aboutme" element={<Aboutme />}></Route>
      <Route path="/skills" element={<Skills />}></Route>
      <Route path="/projects" element={<Projects />}></Route>

    </Routes> 
    </div>
   

  
  )
}
  

export default App;