import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Shield,
  Trash2,
} from "lucide-react";

import { toast } from "react-toastify";

import {
  changePassword,
  deleteAccount,
} from "../../services/userService";

const PasswordField = ({
  label,
  name,
  visible,
  toggle,
  value,
  onChange,
}) => {
  return (
    <div>
      <label className="text-sm font-medium">
        {label}
      </label>

      <div className="relative mt-2">
        <input
          type={visible ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          autoComplete="off"
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-black"
        />

        <button
          type="button"
          onClick={toggle}
          className="absolute right-4 top-1/2 -translate-y-1/2"
        >
          {visible ? (
            <EyeOff size={18} />
          ) : (
            <Eye size={18} />
          )}
        </button>
      </div>
    </div>
  );
};

const Security = () => {
  const [loading, setLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] =
    useState(false);

  const [show, setShow] = useState({
    current: false,
    password: false,
    confirm: false,
  });

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const changeHandler = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (
      formData.newPassword !==
      formData.confirmPassword
    ) {
      return toast.error(
        "Passwords do not match."
      );
    }

    try {
      setLoading(true);

      const data = await changePassword(formData);

      if (data.success) {
        toast.success(data.message);

        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteHandler = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete your account?"
    );

    if (!confirmDelete) return;

    try {
      setDeleteLoading(true);

      const password = prompt(
        "Please enter your current password."
      );

      if (!password) {
        setDeleteLoading(false);
        return;
      }

      const data = await deleteAccount({
        password,
      });

      if (data.success) {
        toast.success(data.message);

        localStorage.removeItem("token");

        window.location.href = "/";
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <Shield className="text-black" />

          <div>
            <h2 className="text-xl font-semibold">
              Security
            </h2>

            <p className="text-sm text-gray-500">
              Update your account password.
            </p>
          </div>
        </div>

        <form
          onSubmit={submitHandler}
          className="mt-6 space-y-5"
        >
          <PasswordField
            label="Current Password"
            name="currentPassword"
            value={formData.currentPassword}
            visible={show.current}
            onChange={changeHandler}
            toggle={() =>
              setShow((prev) => ({
                ...prev,
                current: !prev.current,
              }))
            }
          />

          <PasswordField
            label="New Password"
            name="newPassword"
            value={formData.newPassword}
            visible={show.password}
            onChange={changeHandler}
            toggle={() =>
              setShow((prev) => ({
                ...prev,
                password: !prev.password,
              }))
            }
          />

          <PasswordField
            label="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            visible={show.confirm}
            onChange={changeHandler}
            toggle={() =>
              setShow((prev) => ({
                ...prev,
                confirm: !prev.confirm,
              }))
            }
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black py-3 text-white transition hover:bg-gray-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2
                  size={18}
                  className="animate-spin"
                />
                Updating...
              </span>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>

      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <div className="flex items-center gap-3">
          <Trash2 className="text-red-600" />

          <div>
            <h3 className="font-semibold text-red-700">
              Delete Account
            </h3>

            <p className="mt-1 text-sm text-red-600">
              This action is permanent and cannot be
              undone.
            </p>
          </div>
        </div>

        <button
          onClick={deleteHandler}
          disabled={deleteLoading}
          className="mt-5 w-full rounded-lg border border-red-600 py-3 text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {deleteLoading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2
                size={18}
                className="animate-spin"
              />
              Deleting...
            </span>
          ) : (
            "Delete My Account"
          )}
        </button>
      </div>
    </div>
  );
};

export default Security;