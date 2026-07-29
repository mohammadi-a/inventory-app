import { useMemo, useState } from "react";
import TextField from "../../ui/TextField";
import Select from "../../ui/Select";
import ProductsFilteredRow from "./ProductsFilteredRow";
import useProdAndCat from "../../context/ProdAndCatContext";

function FilterProducts() {
  const [search, setSearch] = useState("");
  const [filterSelectedCat, setFilterSelectedCat] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const { product, setProduct, category } = useProdAndCat();

  const sortOptions = [
    {
      title: "latest",
      value: "latest",
    },
    {
      title: "earliest",
      value: "earliest",
    },
  ];

  const transformedCategories = category.map((item) => ({
    title: item.title,
    value: item.title,
  }));

  const catOptions = [
    {
      title: "All",
      value: "All",
    },
    ...transformedCategories,
  ];

  const handleSort = (e) => {
    setSortBy(e.target.value);
  };

  const handleFilter = (e) => {
    setSearch(e.target.value);
  };

  const handleFilterProductsByCat = (e) => {
    setFilterSelectedCat(e.target.value);
  };

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    const filtered = product.filter((item) =>
      item.title.toLowerCase().includes(term),
    );

    const sorted = [...filtered].sort((a, b) =>
      sortBy === "earliest"
        ? new Date(a.createdAt) - new Date(b.createdAt)
        : new Date(b.createdAt) - new Date(a.createdAt),
    );

    if (filterSelectedCat === "All") return sorted;

    return sorted.filter((item) => item.prodCategory === filterSelectedCat);
  }, [product, search, sortBy, filterSelectedCat]);

  const onDelete = (id) => {
    setProduct((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="text-sm lg:text-lg">
      <h2 className="font-bold text-gray-500 mb-5 border-b border-b-gray-500">
        Filters
      </h2>
      <div className="flex items-center justify-between mb-6">
        <TextField
          style={"flex items-center justify-between w-full gap-x-4"}
          label="search"
          name="search"
          value={search}
          onChange={handleFilter}
        />
      </div>
      <div className="flex items-center justify-between mb-6">
        <Select
          style={"flex items-center justify-between w-full gap-x-4"}
          label="sort"
          name="sort"
          value={sortBy}
          onChange={handleSort}
          options={sortOptions}
          placeHolder={
            <option value="" className="bg-gray-300">
              select a category
            </option>
          }
        />
      </div>

      <div className="flex items-center justify-between mb-6">
        <Select
          style={"flex items-center justify-between w-full gap-x-4"}
          label="category"
          name="category"
          value={filterSelectedCat}
          onChange={handleFilterProductsByCat}
          options={catOptions}
        />
      </div>
      <div>
        <ProductsList products={visibleProducts} onDelete={onDelete} />
      </div>
    </div>
  );
}

export default FilterProducts;

export function ProductsList({ products, onDelete }) {
  return (
    <div className="whitespace-nowrap overflow-auto ">
      <h2 className="font-bold text-gray-500 mb-5 border-b border-b-gray-500 text-sm lg:text-lg">
        Product List
      </h2>
      {products.map((item) => {
        return (
          <ProductsFilteredRow key={item.id} item={item} onDelete={onDelete} />
        );
      })}
    </div>
  );
}
