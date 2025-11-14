
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import AddPets from "./Pages/AddPets";
import DietChart from "./Pages/DietChart";
import Footer from "./Components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddPets />} />
        <Route path="/diet" element={<DietChart />} />
      </Routes>

     
      <Footer />
    </BrowserRouter>
  );
}

export default App;
