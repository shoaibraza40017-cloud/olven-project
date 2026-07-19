import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

import useUser from "../hooks/useUser";

import ProfileSidebar from "../components/profile/ProfileSidebar";
import PersonalInfo from "../components/profile/PersonalInfo";
import AddressBook from "../components/profile/AddressBook";
import Security from "../components/profile/Security";

import { logoutUser } from "../services/userService";

import { toast } from "react-toastify";

const Profile = () => {
  const navigate = useNavigate();

  const { loading } = useUser();

  const [activeTab, setActiveTab] = useState("profile");

  const [logoutLoading, setLogoutLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);

      const data = await logoutUser();

      if (data.success) {
        localStorage.removeItem("token");

        toast.success("Logged out successfully.");

        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLogoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2
          size={42}
          className="animate-spin text-black"
        />
      </div>
    );
  }

  return (
    <section className="bg-gray-50 mt-16 min-h-screen py-6">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}

        <div className="mb-6">

          <h1 className="text-3xl font-bold text-gray-900">
            My Account
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your profile, addresses and account security.
          </p>

        </div>

        {/* Layout */}

        <div className="flex flex-col lg:flex-row gap-6">

          <ProfileSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            handleLogout={handleLogout}
            logoutLoading={logoutLoading}
          />

          <div className="flex-1">

            {activeTab === "profile" && (
              <PersonalInfo />
            )}

            {activeTab === "address" && (
              <AddressBook />
            )}

            {activeTab === "security" && (
              <Security />
            )}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Profile;