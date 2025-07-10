import { Data } from "../../store/Data";
import Icons from "../icons/Icons";

const LogoutButton = () => {
  const { logout } = Data();

  return (
    <button
      onClick={logout}
      className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
    >
      <Icons.Logout />
      <span className="hidden md:inline">Logout</span>
    </button>
  );
};

export default LogoutButton; 