import React from "react";

const Marquee = ({ imagesurl, reverse = false }) => {
  // duplicate for seamless loop
  const track = imagesurl.concat(imagesurl);

  return (
    <div className="w-full overflow-hidden">
      <div
        className={`
          flex items-center gap-8 sm:gap-12 md:gap-16 
          whitespace-nowrap will-change-transform 
          ${reverse ? "animate-marquee-rev" : "animate-marquee"}
        `}
      >
        {track.map((url, i) => (
          <img
            key={i}
            src={url}
            alt="logo"
            className="object-contain h-6 transition sm:h-8 md:h-10 opacity-90 hover:opacity-100"
          />
        ))}
      </div>
    </div>
  );
};

export default Marquee;
