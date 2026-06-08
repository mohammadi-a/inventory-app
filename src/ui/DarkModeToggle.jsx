import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import useDarkMode from "../context/DarkModContext";

function DarkModeToggle() {
  const { toggleDarkMode, isDarkMode } = useDarkMode();

  return (
    <button onClick={toggleDarkMode}>
      {isDarkMode ? (
        <HiOutlineSun className="w-5 h-5 text-gray-900" />
      ) : (
        <HiOutlineMoon className="w-5 h-5 text-gray-900" />
      )}
    </button>
  );
}

export default DarkModeToggle;
