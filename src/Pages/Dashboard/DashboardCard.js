import React from "react";
import { Link } from "react-router-dom";

const DashboardCard = ({ to, icon, title, color, onClick }) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="bg-white/10 border border-white/20 rounded-xl p-14 text-center hover:bg-white/20 transition"
    >
      <div style={{ color }}>{icon}</div>
      <p className="mt-3 text-lg text-white font-semibold">{title}</p>
    </Link>
  );
};

export default DashboardCard;
