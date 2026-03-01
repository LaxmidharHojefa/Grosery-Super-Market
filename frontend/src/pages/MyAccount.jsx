import React, { useEffect, useState } from "react";
import { FiUser, FiFileText, FiHeart, FiMapPin, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MyAccount = () => {
  const [activeTab, setActiveTab] = useState("account");
  const [isUpdating, setIsUpdating] = useState(false);
  const { user, refreshProfile, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    gender: "",
    address: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
        phoneNumber: user.phoneNumber || "",
        gender: user.gender || "Other",
        address: user.address || "",
      });
      return;
    }

    refreshProfile().catch(() => {
      navigate("/login");
    });
  }, [user, refreshProfile, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setIsUpdating(true);
      await updateProfile({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber,
        gender: formData.gender,
        address: formData.address,
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const menuItems = [
    { id: "account", label: "Account info", icon: <FiUser /> },
    { id: "orders", label: "My Orders", icon: <FiFileText /> },
    { id: "favourite", label: "My Favourite", icon: <FiHeart /> },
    { id: "address", label: "My Address", icon: <FiMapPin /> },
    { id: "logout", label: "Logout", icon: <FiLogOut /> },
  ];

  return (
    <section className="max-w-[1320px] mx-auto px-4 my-[60px]">
      <div className="flex flex-col lg:flex-row gap-[30px]">
        <aside className="bg-[#F7F7F7] rounded-[16px] overflow-hidden max-w-[312px] w-full max-h-[250px]">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => (item.id === "logout" ? handleLogout() : setActiveTab(item.id))}
              className={`w-full flex items-center gap-[14px] px-[20px] py-[14px] border-b last:border-b-0 text-left ${
                activeTab === item.id ? "bg-[#3DB54A] text-white" : "bg-[#F7F7F7] text-[#3A3A3A]"
              } cursor-pointer`}
            >
              <span className="text-[18px]">{item.icon}</span>
              <span className="font-medium text-[15px]">{item.label}</span>
            </button>
          ))}
        </aside>

        <div className="flex-1 bg-[#F7F7F7] rounded-[16px] p-[32px]">
          {activeTab === "account" && (
            <>
              <h2 className="text-[28px] font-semibold mb-[30px]">Account Information</h2>

              <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-[20px] max-w-[850px]">
                <input name="firstName" value={formData.firstName} onChange={handleChange} className="border rounded-[30px] h-[50px] px-[20px] border-[#CECACA] focus:outline-none" placeholder="First Name" />
                <input name="lastName" value={formData.lastName} onChange={handleChange} className="border rounded-[30px] h-[50px] px-[20px] border-[#CECACA] focus:outline-none" placeholder="Last Name" />
                <input name="email" value={formData.email} className="border rounded-[30px] h-[50px] px-[20px] md:col-span-2 border-[#CECACA] focus:outline-none" placeholder="Email" readOnly />
                <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="border rounded-[30px] h-[50px] px-[20px] border-[#CECACA] focus:outline-none" placeholder="Phone number" />
                <select name="gender" value={formData.gender} onChange={handleChange} className="border rounded-[30px] h-[50px] px-[20px] border-[#CECACA] focus:outline-none appearance-none cursor-pointer">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <input name="address" value={formData.address} onChange={handleChange} className="border rounded-[30px] h-[50px] px-[20px] md:col-span-2 border-[#CECACA] focus:outline-none" placeholder="Address" />

                <button type="submit" disabled={isUpdating} className="mt-[30px] max-w-[115px] bg-[#3DB54A] text-white h-[36px] rounded-[10px] cursor-pointer disabled:opacity-70">
                  {isUpdating ? "Updating..." : "Update"}
                </button>
              </form>
            </>
          )}

          {activeTab === "orders" && <h2 className="text-[28px] font-semibold mb-[24px]">My Orders</h2>}
          {activeTab === "favourite" && <h2 className="text-[28px] font-semibold">My Favourite</h2>}
          {activeTab === "address" && <h2 className="text-[28px] font-semibold">My Address</h2>}
        </div>
      </div>
    </section>
  );
};

export default MyAccount;

