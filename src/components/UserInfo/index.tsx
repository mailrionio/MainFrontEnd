import { getFirstLetters } from "@/helpers";
import { Link } from "react-router-dom";
import { FC } from "react";

interface UserInfoProps {
  image?: string;
  name: string;
  email: string;
  cc?: string;
  to?: string;
}

const UserInfo: FC<UserInfoProps> = ({ image, to, name, email, cc }) => {
  return (
    <Link
      to={to || "/account-settings"}
      className="flex items-center w-full py-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md"
    >
      {/* Avatar */}
      <div className="flex items-center justify-center w-10 h-10 mr-3 rounded-full border-4 border-gray-300 dark:border-gray-600 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-primary text-white text-sm font-medium">
            {getFirstLetters(name)}
          </div>
        )}
      </div>

      {/* User Details */}
      <div className="flex flex-col min-w-0">
        <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
          {name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
          {email}
        </p>
        {cc && (
          <span className="text-xs text-gray-500 dark:text-gray-500">
            cc: {cc}
          </span>
        )}
      </div>
    </Link>
  );
};

export default UserInfo;