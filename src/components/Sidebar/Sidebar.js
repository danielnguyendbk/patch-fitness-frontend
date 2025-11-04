import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import { useLocation } from "react-router-dom";


const menuItems = [
  { icon: "📊", label: "Dashboard", path: "/dashboard" },
  { icon: "👥", label: "Thành viên", path: "/members" },
];
const Sidebar = ({ userName = "Người dùng" }) => {
  const [userAvatar, setUserAvatar] = useState("/people.png");
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const navigate = useNavigate();
  const location = useLocation();

  // 🌐 Đồng bộ menu với đường dẫn
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    const currentItem = menuItems.find((item) =>
      location.pathname.startsWith(item.path)
    );
    if (currentItem) {
      setActiveMenu(currentItem.label);
    }
  }, [location.pathname, navigate]);
  if (!localStorage.getItem("token")) return null;

  // 📸 Upload avatar
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setUserAvatar(ev.target.result);
    reader.readAsDataURL(file);
  };

  // 🌅 Greeting theo giờ
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Chào buổi sáng";
    if (hour < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");// reset toàn bộ app state
  };
  // 🧭 Điều hướng menu
  const handleClick= (item) => {
    setActiveMenu(item.path);
    navigate(item.path);
  }   

  return (
    <div className="w-80 group min-h-screen glass-effect p-6 shadow-2xl flex flex-col justify-between">
      {/* Hồ sơ người dùng */}
      <div>
        <div className="text-center mb-8">
          <div
            className="relative w-24 h-24 rounded-full overflow-hidden bg-white/20 border-4 border-white/30 mx-auto mb-4 cursor-pointer hover:scale-105 transition-all duration-300"
            onClick={() => document.getElementById("avatar-upload").click()}
          >
           {userAvatar ? (
    <img
      src={userAvatar}
      alt="avatar"
      className="w-full h-full object-cover"
    />
  ) : (
    <div className="flex items-center justify-center w-full h-full">
      <svg
        className="w-16 h-16 text-white/70"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
          clipRule="evenodd"
        />
      </svg>
    </div>
  )}

          {/* Overlay khi hover */}
          <label
            htmlFor="avatar-upload"
            className="absolute inset-0 flex items-center justify-center bg-black/50 text-white text-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
          >
             Click để tải ảnh
          </label>
          </div>

          <input
            id="avatar-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />

          <h3 className="text-xl font-semibold text-white mt-2">
            {getGreeting()}!
          </h3>
          <p className="text-white/80">admin</p>
          <p className="text-white/60 text-sm mt-1">
            Chúc bạn một ngày tốt lành ☀️
          </p>
        </div>

        {/* Menu */}
        <nav className="space-y-2">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleClick(item)}
              className={`flex items-center px-4 py-3 rounded-lg w-full text-left transition-all duration-300 ${
                activeMenu === item.label
                  ? "bg-white/20 text-white border-l-4 border-white"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="text-xl mr-3">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Nút Logout */}
      <div className="mt-8 pt-6 border-t border-white/20">
        <button
          onClick={handleLogout}
          className="w-full flex items-center px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-300 cursor-pointer"
        >
          <LogoutIcon className="mr-3" />
          <span className="font-medium">Đăng xuất</span>
        </button>
      </div>
      
    </div>
    
  );
};

export default Sidebar;
