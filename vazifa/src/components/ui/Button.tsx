import "../../assets/styles/button.css";
import React from "react";
import Icon from "./Icon";
interface ButtonProps {
  variant: "small" | "medium";
  children: React.ReactNode;
}

const Button = ({ variant, children }: ButtonProps) => {
  return <button className={`btn ${variant}`}>${children} </button>;
};

export default Button;
