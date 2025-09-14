

import React from "react";
import { WiDirectionRight } from "react-icons/wi";
import { IoIosReturnRight } from "react-icons/io";

const Card = ({width,start,para,hover="none"}) => {
  return (
    <div className={`${width} p-5 text-white bg-zinc-800 rounded-xl hover:${hover} min-h-[30ren]  flex flex-col`}>
        <div className="w-full">
                  <div className="flex justify-between w-full item-center">
        <h3>one heading</h3>
        <WiDirectionRight />

      </div>
      <div>
        <h1 className="mt-10 text-3xl font-medium">Let's get to it, together.</h1>
      </div>
        </div>
        <div className="w-full down mt-60">
            {
              start && (

                <>
                <h1 className="font-semibold leading-none tracking-tight mb-25 text-8xl"> Start a Project</h1>
            <button className="flex gap-2 px-3 py-2 mt-2 border-2 rounded-full border-zinc-700 item-center jutify-between bg-zinc-100 text-zinc-900">
                Contact Us
                <IoIosReturnRight />

            </button>
                </>
              )
            }
            {
              para&&(
                <p className="mt-20 text-sm text-zinc-600 font reguler">Explore what drives our team</p>
              )
            }
        </div>

    </div>
  );
};

export default Card;

