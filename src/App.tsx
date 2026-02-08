// import { useState } from "react";
import Home from "./components/Pages/Home/Home";
import { BrowserRouter, Routes, Link, Route} from "react-router-dom";
import "./App.css";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      {/* <nav>
        <Link to="/">Home</Link>
      </nav> */}
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
