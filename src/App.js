import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Welcome from "../src/Pages/Welcom";
import Signup from "../src/Pages/Signup";
import Login from "../src/Pages/Login";
import Dashboard from "../src/Pages/Dashboard"
import Account from "../src/Pages/Account";
function App() {
  return (
    <Router>
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <div className="w-[375px] h-[812px] bg-white shadow-lg rounded-xl overflow-hidden">
          
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
