import { useState } from "react";
import FilterProducts from "../features/products/FilterProducts";
import CreateProductForm from "../features/products/CreateProductForm";
import CreateCategoryForm from "../features/categories/CreateCategoryForm";

function ProductsLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row gap-y-4 md:gap-x-8 md:justify-between">
      <div className="flex flex-col gap-y-4 w-full">
        <div className="">
          <button
            onClick={() => setOpen(!open)}
            id="toggle-add-category"
            className={`text-gray-500 ${open ? "hidden" : ""}`}
          >
            Add New category?
          </button>
          {open && (
            <div>
              <CreateCategoryForm open={open} setOpen={setOpen} />
            </div>
          )}
        </div>
        <div>
          <CreateProductForm />
        </div>
      </div>
      <div className="flex flex-col w-full">
        <div>
          <FilterProducts />
        </div>
      </div>
    </div>
  );
}

export default ProductsLayout;
