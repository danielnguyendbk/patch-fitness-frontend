import React from "react";
import DashboardCard from "@/Pages/Dashboard/DashboardCard";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import AccessAlarmIcon from "@mui/icons-material/AccessAlarm";
import ErrorIcon from "@mui/icons-material/Error";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import ReportIcon from "@mui/icons-material/Report";
import WarningIcon from "@mui/icons-material/Warning";

const Dashboard = () => {
  const handleOnClickMenu = (func) => {
    sessionStorage.setItem("func", func);
  };

  return (

    <div className="w-full text-black p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1️⃣ Joined Members */}
        <DashboardCard
          to="/members"
          icon={<PeopleAltIcon sx={{ fontSize: 48 }} />}
          title="Joined Members"
          color="#34d399"
          onClick={() => handleOnClickMenu("joinedMembers")}
        />

        {/* 2️⃣ Monthly Joined */}
        <DashboardCard
          to="/specific/monthly"
          icon={<SignalCellularAltIcon sx={{ fontSize: 48 }} />}
          title="Monthly Joined"
          color="#a78bfa"
          onClick={() => handleOnClickMenu("monthlyJoined")}
        />

        {/* 3️⃣ Expiring in 3 Days */}
        <DashboardCard
          to="/specific/threeDayExpire"
          icon={<AccessAlarmIcon sx={{ fontSize: 48 }} />}
          title="Expiring in 3 Days"
          color="#f87171"
          onClick={() => handleOnClickMenu("threeDayExpire")}
        />

        {/* 4️⃣ Expiring in 4–7 Days */}
        <DashboardCard
          to="/specific/fourToSevenDaysExpire"
          icon={<WarningIcon sx={{ fontSize: 48 }} />}
          title="Expiring in 4–7 Days"
          color="#fb923c"
          onClick={() => handleOnClickMenu("fourToSevenDaysExpire")}
        />

        {/* 5️⃣ Expired Members */}
        <DashboardCard
          to="/specific/expired"
          icon={<ErrorIcon sx={{ fontSize: 48 }} />}
          title="Expired Members"
          color="#ef4444"
          onClick={() => handleOnClickMenu("expired")}
        />

        {/* 6️⃣ Inactive Members */}
        <DashboardCard
          to="/specific/inactive"
          icon={<ReportIcon sx={{ fontSize: 48 }} />}
          title="Inactive Members"
          color="#facc15"
          onClick={() => handleOnClickMenu("inActiveMembers")}
        />
      </div>

    </div>
  );
};

export default Dashboard;
