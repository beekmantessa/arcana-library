import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Login from "./pages/Login/Login.jsx";
import Home from "./pages/Home/Home.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/books/:workId" element={<p>Boekdetail komt hier</p>} />
        <Route path="/bookshelf" element={<p>Boekenplank komt hier</p>} />
        <Route path="/lists" element={<p>Mijn lijsten komt hier</p>} />
      </Routes>
    </>
  );
}

export default App;
