import { Routes, Route } from "react-router-dom";
import "../src/App.css";
import Home from "./Pages/home";
import Accessories from "./Pages/accessories";
import Bags from "./Pages/bags";
import Belts from "./Pages/belts";
import Shoes from "./Pages/shoes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/accessories" element={<Accessories />} />
      <Route path="/bags" element={<Bags />} />
      <Route path="/belts" element={<Belts />} />
      <Route path="/shoes" element={<Shoes />} />
    </Routes>
  );
}

export default App;
