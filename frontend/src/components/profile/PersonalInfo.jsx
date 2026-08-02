import React, { useEffect, useState } from "react";
import { Camera, Trash2, Loader2 } from "lucide-react";

import useUser from "../../hooks/useUser";

import {
  updateProfile,
  uploadProfileImage,
  removeProfileImage,
} from "../../services/userService";

import { toast } from "react-toastify";

const PersonalInfo = () => {
  const { user, setUser } = useUser();

  const [saving, setSaving] = useState(false);

  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    gender: "",
  });

  useEffect(() => {
    if (!user) return;

    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      phone: user.phone || "",
      gender: user.gender || "",
    });
  }, [user]);

  const onChangeHandler = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const saveProfile = async () => {
    try {
      setSaving(true);

      const data = await updateProfile(formData);

      if (data.success) {
        setUser(data.user);

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const imageHandler = async (event) => {
    try {
      const file = event.target.files[0];

      if (!file) return;

      const body = new FormData();

      body.append("image", file);

      setUploading(true);

      const data = await uploadProfileImage(body);

      if (data.success) {
        setUser((prev) => ({
          ...prev,
          profileImage: data.profileImage,
        }));

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async () => {
    try {
      setUploading(true);

      const data = await removeProfileImage();

      if (data.success) {
        setUser((prev) => ({
          ...prev,
          profileImage: "",
        }));

        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">

      <h2 className="text-xl font-semibold">
        Personal Information
      </h2>

      <p className="text-sm text-gray-500 mt-1">
        Manage your account details.
      </p>

      {/* Image */}

      <div className="mt-8 flex flex-col items-center">

        <div className="relative">

          <img
            src={
              user?.profileImage ||
              "https://ui-avatars.com/api/?background=111111&color=ffffff&name=User"
            }
            className="w-28 h-28 rounded-full object-cover border"
            alt=""
          />

          <label className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center cursor-pointer">

            {uploading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Camera size={18} />
            )}

            <input
              hidden
              type="file"
              accept="image/*"
              onChange={imageHandler}
            />

          </label>

        </div>

        {user?.profileImage && (
          <button
            onClick={deleteImage}
            className="mt-4 text-red-600 flex items-center gap-2 text-sm"
          >
            <Trash2 size={16} />

            Remove Photo
          </button>
        )}

      </div>

      {/* Form */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

        <div>

          <label className="text-sm font-medium">
            First Name
          </label>

          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={onChangeHandler}
            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none"
          />

        </div>

        <div>

          <label className="text-sm font-medium">
            Last Name
          </label>

          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={onChangeHandler}
            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none"
          />

        </div>

        <div>

          <label className="text-sm font-medium">
            Email
          </label>

          <input
            readOnly
            value={user?.email || ""}
            className="w-full mt-2 border rounded-lg px-4 py-3 bg-gray-100"
          />

        </div>

        <div>

          <label className="text-sm font-medium">
            Phone
          </label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={onChangeHandler}
            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none"
          />

        </div>

        <div>

          <label className="text-sm font-medium">
            Gender
          </label>

          <select
            name="gender"
            value={formData.gender}
            onChange={onChangeHandler}
            className="w-full mt-2 border rounded-lg px-4 py-3 outline-none"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

        </div>

      </div>

      <button
        onClick={saveProfile}
        disabled={saving}
        className="mt-8 w-full md:w-auto px-8 py-3 rounded-lg bg-black text-white flex items-center justify-center gap-2"
      >
        {saving && (
          <Loader2 size={18} className="animate-spin" />
        )}

        Save Changes
      </button>

    </div>
  );
};

export default PersonalInfo;