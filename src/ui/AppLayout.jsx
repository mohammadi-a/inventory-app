import Header from "./Header";
import ProductsLayout from "./ProductsLayout";

function AppLayout() {
  return (
    <div className="h-screen w-full flex flex-col">
      <Header />
      <div className="bg-gray-200 p-4 overflow-y-auto h-screen">
        <div className="mx-auto lg:max-w-screen-xl">
          <ProductsLayout />
        </div>
      </div>
    </div>
  );
}

export default AppLayout;
