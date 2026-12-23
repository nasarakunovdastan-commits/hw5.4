import classes from "./Button.module.css";

export const Button = ({
  children,
  type = "button",
  variant = "black",
  ...props
}) => {
  return (
    <button
      {...props}
      type={type}
      className={`${classes.button} ${classes[variant] || classes.black}`}
    >
      {children}
    </button>
  );
};
