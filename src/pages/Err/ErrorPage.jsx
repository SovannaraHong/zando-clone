import React, { useEffect } from "react";
import { Link } from "react-router-dom";
const ErrorPage = () => {
  useEffect(() => {
    document.title = "Somthing Went Wrong!";
  }, []);
  return (
    <div className="flex justify-center items-center h-screen flex-col">
      <img
        className="w-[900px]"
        src="https://exporterkey.com/frontend/assets/img/404-error-page.gif"
        alt=""
      />
      <Link to={"/"}>
        <h1 className="bg-gray-400 text-white font-Poppine text-[20px] font-semibold rounded-[5px] px-[14px] py-[5px] ">
          Back To HomePages
        </h1>
      </Link>
    </div>
  );
};

export default ErrorPage;
