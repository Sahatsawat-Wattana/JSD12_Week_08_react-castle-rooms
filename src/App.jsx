import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import CastleRoom from "./components/CastleRoom";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="flex pt-4 pb-4 bg-gray-900 items-center gap-8 justify-center">
        <Link to="/">
          <button className="font-bold p-4 text-2xl bg-gray-700 rounded text-white focus:bg-yellow-300 focus:text-black cursor-pointer">
            Home
          </button>
        </Link>
        <Link to="/CastleRooms">
          <button className="font-bold p-4 text-2xl bg-gray-700 rounded text-white focus:bg-yellow-300 focus:text-black cursor-pointer">
            CastleRoom
          </button>
        </Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/CastleRooms" element={<CastleRoom />} />
      </Routes>
    </BrowserRouter>
  );
}
