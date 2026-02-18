import React from "react";

const hero = () => {
  return (
    <div className="hero mx-10 my-3  text-white bg-center bg-cover  h-[85vh] w-auto rounded-2xl py-4  ">
      <div className="w-full px-45 h-11/12 text-center flex flex-col items-center justify-center ">
        <h1 className="text-5xl 'font-[500]'">Unleash Your Inner Champion Today. All In One Place.</h1>
        <h2 className="my-4 w-xl">
          Join the ultimate tennis experience - where passion meets performance,
          and every swing brings you closer to victory.
        </h2>
        <button className="bg-[#0D1A2D] text-[1.1rem] font-extralight text-neutral-50 rounded-full border-none py-1.5 px-6">Start your own journey</button>
      </div>
      <div className=" flex justify-between px-8 ">
        <div className="w-1/6 text-[14px] font-extralight">
            <p>Train with real professionals.
Get the real results.</p>
        </div>
        <div className="flex items-center gap-4 font-extralight ">
            <a href="#">Instagram <i class="ri-arrow-right-up-long-line"></i></a>
            <a href="#">Facebook <i class="ri-arrow-right-up-long-line"></i></a>
            <a href="#">Tik Tok <i class="ri-arrow-right-up-long-line"></i></a>
        </div>
      </div>
    </div>
  );
};

export default hero;
