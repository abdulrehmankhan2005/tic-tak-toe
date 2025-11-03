import React from "react";

const Square = (props) => {
  return (
    <div
      onClick={props.onClick}
      className="w-24 h-24 border border-gray-400 flex items-center justify-center text-3xl font-bold cursor-pointer hover:bg-gray-200 transition duration-150"
    >
      {props.value}
    </div>
  );
};

export default Square;
