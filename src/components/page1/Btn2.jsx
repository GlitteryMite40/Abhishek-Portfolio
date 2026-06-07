import React from "react";

const Btn2 = () => {
  return (
    <div className="text-white h-12 w-fit items-center flex justify-center p-5 bg-black  ">
      <DrawOutlineButton>Let's talk</DrawOutlineButton>
    </div>
  );
};

const DrawOutlineButton = ({ children, ...rest }) => {
  return (
    <button
      onClick={() => window.open("https://mail.google.com/mail/u/0/?to=abhipaste23@gmail.com&fs=1&tf=cm", "_blank")}
      {...rest}
      className="group relative px-4 py-2 font-medium text-slate-100 transition-colors duration-400 hover:text-white "
    >
      <span>{children}</span>

      {/* TOP */}
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-white transition-all duration-100 group-hover:w-full" />

      {/* RIGHT */}
      <span className="absolute right-0 top-0 h-0 w-0.5 bg-white transition-all delay-100 duration-100 group-hover:h-full" />

      {/* BOTTOM */}
      <span className="absolute bottom-0 right-0 h-0.5 w-0 bg-white transition-all delay-200 duration-100 group-hover:w-full" />

      {/* LEFT */}
      <span className="absolute bottom-0 left-0 h-0 w-0.5 bg-white transition-all delay-300 duration-100 group-hover:h-full" />
    </button>
  );
};

export default Btn2;