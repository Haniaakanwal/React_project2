import React from "react";

const Page2center = () => {
  return (
    <div className="h-[55%] w-full flex items-center justify-around">
      <div className="h-[93%] w-[30%] bg-[#0D1A2D] rounded-3xl p-10 flex flex-col justify-between">
        <p className="text-white text-2xl ">
          Professional hard courts{" "}
          <span className="opacity-60">
            with tournament-grade lighting & climate control — play in{" "}
          </span>{" "}
          perfect conditions, in any season
        </p>
        <h3 className="text-white opacity-40 text-xl font-extralight">
          Game Mode
        </h3>
      </div>
      <div className="Page2-center h-[93%] w-[30%]  bg-cover bg-center rounded-3xl  flex items-center justify-center">
        <button className="px-7 py-1 bg-amber-50/20 backdrop-blur-xs rounded-full text-xl text-white">
          Private & Group Lessons
        </button>
      </div>
      <div className="h-[93%] w-[30%] bg-[#F6F8FC]  rounded-3xl p-6">
        <h1 className="text-6xl font-bold">100+</h1>
        <h2 className="text-[18px] py-1">Pro Coaches</h2>
        <p className=" text-[15px] opacity-40">
          Certified professionals ready to boost your <br/> game from first serve to
          tournament level.
        </p>
        <div className="flex justify-between mt-10"><p>Beginner </p> <p>55</p> </div>
        <div className="flex justify-between"><p>Intermediate</p> <p>40</p></div>
        <div className="flex justify-between"><p>Advanced </p> <p>35</p></div>
      </div>
    </div>
  );
};

export default Page2center;
