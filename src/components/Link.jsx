import React from "react";

const Link = ({ route }) => {
  return (
    <li
      key={route.id}
      className="p-2 bg-green-200 md:bg-transparent hover:bg-gray-300 rounded border w-full border-gray-400 md:rounded-none md:border-0 md:w-auto md:border-transparent"
    >
      <a href={route.path}>{route.name}</a>
    </li>
  );
};

export default Link;
