import type { ReactNode } from "react";

interface CardProps {
  title: string;
  value: number;
  icon: ReactNode;
}

const Card = ({ title, value, icon }: CardProps) => {
  return (
    <div className="card-common items-center gap-4 p-5">
      <div className="card-icon">
        {icon}
      </div>

      <div>
        <p className="text-common">
          {title}
        </p>
        <p className="text-2xl font-semibold text-gray-900 dark:text-white">
          {value}
        </p>
      </div>
    </div>
  );
};

export default Card;
