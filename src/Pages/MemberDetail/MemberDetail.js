import React, { useState, useEffect } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate, useParams } from "react-router-dom";
import Switch from "react-switch";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {mockMembers} from "@/data/mockData";
import { mockMemberships } from "@/data/mockData";

const MemberDetail = () => {
  const [status, setStatus] = useState("Pending");
  const [renew, setRenew] = useState(false);
  const [membership, setMembership] = useState([]);
  const [data, setData] = useState(null);
  const [planMember, setPlanMember] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchData();
    fetchMembership();
  }, []);

  const fetchMembership = () => {
    setMembership(mockMemberships);
  };

  const fetchData = () => {
    const member = mockMembers.find((m) => m.id === Number(id));
    if (member) {
      setData(member);
      setStatus(member.status);
      setPlanMember(member.plan);
    } else {
      toast.error("Không tìm thấy thành viên!");
    }
  };

  const handleSwitchBtn = () => {
    const newStatus = status === "Active" ? "Inactive" : "Active";
    setStatus(newStatus);
    toast.info(`Đã đổi trạng thái sang ${newStatus}`);
  };

  const isDateInPast = (inputDate) => {
    const today = new Date();
    const givenDate = new Date(inputDate);
    return givenDate < today;
  };

  const handleOnChangeSelect = (event) => {
    setPlanMember(event.target.value);
  };

  const handleRenewSaveBtn = () => {
    toast.success(`Gia hạn thành công với ${planMember}`);
    setRenew(false);
  };

  return (
    <div className="w-3/4 text-black p-5">
      <div
        onClick={() => navigate(-1)}
        className="border-2 w-fit text-xl font-sans text-white p-2 rounded-xl bg-slate-900 cursor-pointer"
      >
        <ArrowBackIcon /> Go Back
      </div>

      {data ? (
        <div className="mt-10 p-2">
          <div className="w-full h-fit flex flex-col md:flex-row">
            {/* Ảnh thành viên */}
            <div className="w-full md:w-1/3 mx-auto">
              <img
                src={data.profilePic}
                alt="member"
                className="w-full rounded-lg shadow-md"
              />
            </div>

            {/* Thông tin */}
            <div className="w-full md:w-2/3 mt-5 text-xl p-5">
              <div className="text-3xl font-bold mb-4 text-slate-800">
                {data.name}
              </div>
              <div className="mt-1 mb-2 text-2xl font-semibold">
                Ngày tham gia:{" "}
                {data.createdAt.slice(0, 10).split("-").reverse().join("-")}
              </div>
              <div className="mt-1 mb-2 text-2xl font-semibold">
                Ngày hết hạn:{" "}
                {data.nextBillDate.slice(0, 10).split("-").reverse().join("-")}
              </div>

              <div className="mt-1 mb-4 text-2xl font-semibold flex items-center gap-4">
                Trạng thái:
                <Switch
                  onColor="#6366F1"
                  checked={status === "Active"}
                  onChange={handleSwitchBtn}
                />
                <span
                  className={`font-bold ${
                    status === "Active" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {status}
                </span>
              </div>

              <div className="text-2xl mb-3 font-semibold">
                Gói hiện tại:{" "}
                <span className="text-indigo-600">{planMember}</span>
              </div>

              {isDateInPast(data.nextBillDate) && (
                <div
                  onClick={() => setRenew((prev) => !prev)}
                  className={`mt-1 rounded-lg p-3 border-2 border-slate-900 text-center ${
                    renew && status === "Active"
                      ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                      : ""
                  } w-full md:w-1/2 cursor-pointer hover:text-white hover:bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500`}
                >
                  Gia hạn
                </div>
              )}

              {renew && status === "Active" && (
                <div className="mt-4 space-y-4">
                  <select
                    value={planMember}
                    onChange={handleOnChangeSelect}
                    className="p-3 border border-gray-400 rounded-md w-full md:w-1/2"
                  >
                    {membership.map((plan) => (
                      <option key={plan.id} value={plan.name}>
                        {plan.name} - {plan.price.toLocaleString()}₫
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleRenewSaveBtn}
                    className="block mt-2 bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
                  >
                    Lưu thay đổi
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center mt-20 text-2xl text-gray-500">
          Đang tải dữ liệu...
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default MemberDetail;
