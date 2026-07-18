import React from "react";
import {
  User,
  MapPin,
  Shield,
  LogOut,
} from "lucide-react";

import useUser from "../../hooks/useUser";

const menuItems = [
  {
    id: "profile",
    label: "Profile",
    icon: User,
  },
  {
    id: "address",
    label: "Address",
    icon: MapPin,
  },
  {
    id: "security",
    label: "Security",
    icon: Shield,
  },
];

const ProfileSidebar = ({
  activeTab,
  setActiveTab,
  handleLogout,
}) => {
  const { user } = useUser();

  return (
    <>
      {/* ================= MOBILE ================= */}

      <div className="lg:hidden bg-white rounded-xl border border-gray-200 p-4">

        <div className="flex items-center gap-3">

          <img
            src={
              user?.profileImage ||
              "https://ui-avatars.com/api/?background=111111&color=ffffff&name=User"
            }
            alt="Profile"
            className="w-14 h-14 rounded-full border object-cover"
          />

          <div className="min-w-0">

            <h2 className="font-semibold text-gray-900 truncate">
              {user?.firstName} {user?.lastName}
            </h2>

            <p className="text-sm text-gray-500 truncate">
              {user?.email}
            </p>

          </div>

        </div>

        <div className="mt-5 flex gap-3 overflow-x-auto scrollbar-hide">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-shrink-0 flex flex-col items-center justify-between gap-2 px-5 py-3 rounded-xl border transition-all

                ${
                  activeTab === item.id
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 border-gray-200"
                }
                
                `}
              >
                <Icon size={20} />

                <span className="text-xs font-medium">
                  {item.label}
                </span>

              </button>
            );
          })}

          {/* <button
            onClick={handleLogout}
            className="flex-shrink-0 flex flex-col items-center justify-center gap-2 px-5 py-3 rounded-xl border border-red-200 text-red-600"
          >
            <LogOut size={20} />

            <span className="text-xs font-medium">
              Logout
            </span>

          </button> */}

        </div>

      </div>

      {/* ================= DESKTOP ================= */}

      <aside className="hidden lg:block w-80 bg-white rounded-xl border border-gray-200 overflow-hidden">

        <div className="p-6 border-b">

          <div className="flex items-center gap-4">

            <img
              src={
                user?.profileImage ||
                "https://ui-avatars.com/api/?background=111111&color=ffffff&name=User"
              }
              alt="Profile"
              className="w-16 h-16 rounded-full border object-cover"
            />

            <div className="min-w-0">

              <h2 className="font-semibold text-lg truncate">
                {user?.firstName} {user?.lastName}
              </h2>

              <p className="text-sm text-gray-500 truncate">
                {user?.email}
              </p>

            </div>

          </div>

        </div>

        <div className="p-3 space-y-2">

          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all

                ${
                  activeTab === item.id
                    ? "bg-black text-white"
                    : "hover:bg-gray-100 text-gray-700"
                }
                
                `}
              >
                <Icon size={20} />

                <span className="font-medium">
                  {item.label}
                </span>

              </button>
            );
          })}

        </div>

        {/* <div className="border-t p-3">

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50"
          >
            <LogOut size={20} />

            Logout

          </button>

        </div> */}

      </aside>
    </>
  );
};

export default ProfileSidebar;