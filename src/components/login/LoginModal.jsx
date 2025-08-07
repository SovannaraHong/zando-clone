import React, { useState } from "react";

const LoginModal = ({ show, onClose }) => {
  const [activeTab, setActiveTab] = useState("login");

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white w-[350px] p-6 rounded-lg shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl font-bold"
        >
          &times;
        </button>

        {/* Tab Navigation */}
        <div className="flex mb-4 border-b">
          <span
            onClick={() => setActiveTab("login")}
            className={`mr-6 font-bold cursor-pointer ${
              activeTab === "login"
                ? "border-b-2 border-black"
                : "text-gray-500"
            }`}
          >
            LOGIN
          </span>
          <span
            onClick={() => setActiveTab("register")}
            className={`cursor-pointer ${
              activeTab === "register"
                ? "font-bold border-b-2 border-black"
                : "text-gray-500"
            }`}
          >
            REGISTER
          </span>
        </div>

        {activeTab === "login" ? (
          <>
            <form className="space-y-4">
              <div>
                <label className="text-sm">Mobile number</label>
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full border px-3 py-2 mt-1 rounded"
                />
              </div>
              <div>
                <label className="text-sm">Password</label>
                <input
                  type="password"
                  placeholder="Enter password"
                  className="w-full border px-3 py-2 mt-1 rounded"
                />
              </div>
              <button className="w-full bg-black text-white py-2 rounded font-semibold">
                LOGIN
              </button>
            </form>

            <p className="text-center text-sm mt-4 font-medium">
              Forgot your password?
            </p>
            <div className="flex items-center justify-center my-4">
              <hr className="flex-grow border" />
              <span className="px-2 text-sm text-gray-500">OR</span>
              <hr className="flex-grow border" />
            </div>

            <button className="w-full border py-2 rounded flex items-center justify-center gap-2 text-sm">
              <i className="fa-brands fa-facebook text-blue-600"></i>
              Continue with Facebook
            </button>

            <p className="text-center text-sm mt-4">
              New to ZANDO?{" "}
              <span
                className="text-blue-500 cursor-pointer"
                onClick={() => setActiveTab("register")}
              >
                Register
              </span>
            </p>
          </>
        ) : (
          <>
            <form className="space-y-4">
              <div>
                <label className="text-sm">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full border px-3 py-2 mt-1 rounded"
                />
              </div>
              <div>
                <label className="text-sm">Mobile number</label>
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full border px-3 py-2 mt-1 rounded"
                />
              </div>
              <div>
                <label className="text-sm">Password</label>
                <input
                  type="password"
                  placeholder="Create password"
                  className="w-full border px-3 py-2 mt-1 rounded"
                />
              </div>
              <button className="w-full bg-black text-white py-2 rounded font-semibold">
                REGISTER
              </button>
            </form>

            <p className="text-center text-sm mt-4">
              Already have an account?{" "}
              <span
                className="text-blue-500 cursor-pointer"
                onClick={() => setActiveTab("login")}
              >
                Login
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
