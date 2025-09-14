import React, { useState } from "react";
import Stripe from "./Stripe";
import { motion } from "framer-motion"; // ✅ import motion

const Stripes = () => {
  const str = [
    {
      title: "Arqitel",
      description:
        "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.",
      live: true,
      case: false,
    },
    {
      title: "Cula",
      description:
        "We immersed ourselves in a 3D world we created to explain how Cula's platform collects data from carbon removal processes and converts them into carbon credit certificates.",
      live: true,
      case: false,
    },
    {
      title: "Layout Land",
      description:
        "An interactive learning game that can educate and entertain you on the basics of web layouts in Webflow.",
      live: true,
      case: false,
    },
    {
      title: "TTR",
      description:
        "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design.",
      live: true,
      case: true,
    },
    {
      title: "Maniv",
      description:
        "A global early-stage venture fund partnering with founders to advance cleaner, safer, and more sustainable movement of people and goods.",
      live: true,
      case: false,
    },
  ];

  const [pos, setPos] = useState(0);

  const mover = (val) => {
    setPos(val * 15); // each stripe is 20rem tall
  };

  return (
    <div className="relative">
      {str.map((elem, index) => (
        <Stripe key={index} strr={elem} mover={() => mover(index)} />
      ))}

      <div className="absolute top-0 w-full h-full text-white pointer-events-none">
        <motion.div
          initial={{ y: "0rem", x: "-50%" }}
          animate={{ y: `${pos}rem` }}
          transition={{ type: "spring", stiffness: 80 }}
          className="absolute window h-[15rem] w-[20rem] bg-zinc-200 left-[44%] -translate-x-[50%] overflow-hidden rounded-lg"
        >
          
          <motion.div
            animate={{ y: `${-pos}rem` }}
            className="w-full h-full "
          >
            <img
              className="object-cover w-full h-full"
              src="https://images.unsplash.com/photo-1755845711249-32cfcdcabfeb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8"
              alt=""
            />
          </motion.div>
          <motion.div
            animate={{ y: `${-pos}rem` }}
            className="w-full h-full "
          >
            <img
              src="https://images.unsplash.com/photo-1755098546010-415d6cd46276?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8"
              alt=""
            />
          </motion.div>
          <motion.div
            animate={{ y: `${-pos}rem` }}
            className="w-full h-full "
          >
            <img className="https://images.unsplash.com/photo-1492551557933-34265f7af79e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2plY3RzfGVufDB8fDB8fHww" src="https://images.unsplash.com/photo-1492551557933-34265f7af79e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb2plY3RzfGVufDB8fDB8fHww" alt="" />
          </motion.div>
          <motion.div
            animate={{ y: `${-pos}rem` }}
            className="w-full h-full "
          >
            <img className="object-cover w-full h-full" src="https://media.istockphoto.com/id/2164543480/photo/ai-businessman-holding-global-network-connection-of-data-global-business-artificial.jpg?s=612x612&w=0&k=20&c=t6xa0UmmT964QnTfq9qMLxefq-8OulOU3xQjIGCChw0=" alt="" />
          </motion.div>
          <motion.div
            animate={{ y: `${-pos}rem` }}
            className="w-full h-full "
          >
            <img className="object-cover w-full h-full" src="https://media.istockphoto.com/id/2162645329/photo/teamwork-meeting-and-ideas-for-solution-or-decision-for-business-workplace-or-company-group.webp?a=1&b=1&s=612x612&w=0&k=20&c=9wyGmqgkEQYc_3KlWeymaaoYjJw7Q7A-4y66WvvgW9A=" alt="" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Stripes;
