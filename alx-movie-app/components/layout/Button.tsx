import React from "react";

type NavButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

const NavButton: React.FC<NavButtonProps> = ({
  active,
  className = "",
  children,
  ...rest
}) => {
  return (
    <button
      className={`px-3 py-2 rounded-md text-sm ${
        active
          ? "bg-gray-900 text-white"
          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
      } ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default NavButton;
