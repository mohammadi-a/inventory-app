import DarkModeToggle from "./DarkModeToggle";

function Header() {
  return (
    <div className="bg-gray-300 py-2 px-8 sticky top-0">
      <div className="container lg:max-w-screen-lg mx-auto flex items-center justify-center gap-x-8">
        <DarkModeToggle />
        <h1 className="text-gray-800 font-bold text-sm text-center md:text-xl">
          Inventory App using tailwind & React.js
        </h1>
      </div>
    </div>
  );
}

export default Header;
