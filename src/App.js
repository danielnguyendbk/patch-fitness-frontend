import "./App.css";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar/Sidebar";
import Dashboard from "@/Pages/Dashboard/Dashboard";
import Home from "@/Pages/Home/Home";
import Members from "@/Pages/Members/Members";
import GeneralUser from "@/Pages/GeneralUser/GeneralUser";
import MemberDetail from "@/Pages/MemberDetail/MemberDetail";
import { ToastContainer,toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Help from "@/components/Help/Help";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(null);
  //  Kiểm tra login khi load app
  useEffect(() => {
  const token = localStorage.getItem("token");
  setIsLogin(!!token);

  if (token && location.pathname === "/") {
    navigate("/dashboard", { replace: true });
  } else if (!token && location.pathname !== "/") {
    navigate("/", { replace: true });
  }
}, [location.pathname, navigate]);

  // 🕐 Khi đang kiểm tra login
  if (isLogin === null) {
    return (
      <div className="flex items-center justify-center h-screen text-white text-xl">
        Đang tải...
      </div>
    );
  }
  //logout function

  const handleLogout = () => {
    localStorage.removeItem("token"); // xoá token
    setIsLogin(false);
    navigate("/");
    toast.success("Đăng xuất thành công!");
  };





  return (
    <div className="flex min-h-screen bg-gradient-to-tr from-[#667eea] to-[#764ba2]">
      {/* Sidebar chỉ hiện khi login */}
      {isLogin && location.pathname !== "/" && <Sidebar onLogout={handleLogout} />}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/member/:id" element={<MemberDetail />} />
          <Route path="/specific/:page" element={<GeneralUser />} />
        </Routes>
      </div>

      {/* ToastContainer toàn cục */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      {/* Nút trợ giúp */}
      {isLogin && location.pathname !== "/" && <Help />}
    </div>
  );
}

export default App;
