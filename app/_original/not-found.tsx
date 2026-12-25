import React from "react";
import MotionSlideInFromOpacity from "../Components/Reusables/MotionSlideInFromOpacity";

import BtnOrLink from "../Components/Reusables/BtnOrLink";
import MotionSlideOpacity from "../Components/Reusables/MotionSlideOpacity";

const NotFoundPage = () => {
  return (
    <section className="glowing-background min-h-[100dvh] defPadding">
      <div className="w-[75%] m-auto hero-content pt-[25vh] text-center">
        <MotionSlideInFromOpacity originVertical={"bottom"}>
          <h1 className="text-4xl lg:text-5xl 2xl:text-7xl font-extrabold tracking-tighter mb-8 inline-block">
            Упс, тука
            <span className=" text-textMain"> нема ништо!</span>
          </h1>
        </MotionSlideInFromOpacity>
        <MotionSlideInFromOpacity originVertical={"bottom"}>
          {" "}
          <p className="lg:text-2xl tracking-tighter text-white/85">
            Оваа страница не постои. <br />
            Вратете се на почетната страница.
          </p>
        </MotionSlideInFromOpacity>
        <MotionSlideOpacity
          delay={0.5}
          direction="x"
          verticalPosition={75}
          className="w-full pt-[5vh] flex justify-center items-center m-auto"
        >
          <BtnOrLink
            isLink
            link="/"
            text={"Кон почетна"}
          />
        </MotionSlideOpacity>
      </div>
    </section>
  );
};

export default NotFoundPage;
