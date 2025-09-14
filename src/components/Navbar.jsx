import React from "react";
import Button from "./Button";

const Navbar = () => {
  return (
    <div className="flex justify-between max-w-screen-xl p-6 mx-auto  item-center border-b-[1px] border-zinc-700">
      <div className="flex nleft item-center">
        <img
          className=""
          src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
          alt=""
        />

        <div className="flex ml-40 text-white links gap-14">
          {["Home", "Work", "Carrer", "", "News"].map((elem, index) =>
            elem.length === 0 ? (
              <span key={index} className="w-[1px] h-[4] bg-zinc-600"></span>
            ) : (
              <a key={index} className="flex gap-1 text-sm item-center" href="#">
                {index === 1 && (
                  <span
                    style={{ boxShadow: "0 0 0.25 #00FF19" }}
                    className="inline-block w-1 h-1 mt-2 bg-green-500 rounded-full"
                  ></span>
                )}
                {elem}
              </a>
            )
          )}
        </div>
      </div>
      <Button />
    </div>
  );
};

export default Navbar;



