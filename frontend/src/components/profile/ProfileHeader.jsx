import React from "react";
import useUser from "../../hooks/useUser";

const ProfileHeader = () => {
  const { user } = useUser();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">

      <h1 className="text-2xl font-semibold text-gray-900">
        My Account
      </h1>

      <p className="text-sm text-gray-500 mt-1">
        Manage your profile, addresses and account security.
      </p>

      <div className="mt-5 flex items-center gap-4">

        <img
          src={
            user?.profileImage ||
            "https://ui-avatars.com/api/?background=111111&color=ffffff&name=User"
          }
          alt=""
          className="w-14 h-14 rounded-full object-cover border"
        />

        <div>
          <h2 className="font-semibold text-gray-900">
            {user?.firstName} {user?.lastName}
          </h2>

          <p className="text-sm text-gray-500">
            {user?.email}
          </p>
        </div>

      </div>

    </div>
  );
};

export default ProfileHeader;