import cn from "@/utils/cn";
import { HTMLProps } from "react";

export interface CardProps extends HTMLProps<HTMLDivElement> {
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = (props) => {
  const { children, className } = props;
  return (
    <div
      className={cn(
        "rounded-lg border border-borderGrey shadow-card-shadow dark:shadow-card-shadow-dark p-4 bg-white",
        "dark:bg-dark-300 dark:text-white dark:border-border-dark-300",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
