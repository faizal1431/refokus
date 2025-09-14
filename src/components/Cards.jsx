import React from "react";
import Card from "./Card";

const Cards = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="grid max-w-screen-xl gap-5 px-4 mx-auto md:grid-cols-3">
        <Card width="md:col-span-1" start={false} para={true} hover="hover:bg-red-600" />
        <Card width="md:col-span-2" start={true} para={false} hover="hover:bg-violet-600" />
      </div>
    </section>
  );
};

export default Cards;
