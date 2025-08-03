import type { HTMLAttributes } from "react";

interface InputProps extends HTMLAttributes<HTMLInputElement> {
  label: string;
  eyeIcon?: boolean;
}

const Input = ({ label, eyeIcon, ...props }: InputProps) => {
  return (
    <>
      <label className="input-label">{label}</label>
      <div>
        <input className="input" {...props} />
        {eyeIcon && {}}
      </div>
    </>
  );
};

export default Input;
