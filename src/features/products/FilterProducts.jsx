import { useEffect, useState } from "react";
import TextField from "../../ui/TextField";
import Select from "../../ui/Select";
import ProductsFilteredRow from "./ProductsFilteredRow";
import useProdAndCat from "../../context/ProdAndCatContext";

function FilterProducts({ newProduct, setNewProduct }) {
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

  useEffect(() => {
    const filteredProduct = product.filter((item) =>
      item.title.includes(search),
    );

    let sortedProducts;
    if (sortBy === "earliest") {
      sortedProducts = filteredProduct.sort(
        (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
      );
    } else {
      sortedProducts = filteredProduct.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
    }

    if (filterSelectedCat === "All") {
      const filteredProductsByCat = sortedProducts;
      setNewProduct(filteredProductsByCat);
    } else {
      const filteredProductsByCat = sortedProducts.filter(
        (item) => item.prodCategory === filterSelectedCat,
      );
      setNewProduct(filteredProductsByCat);
    }
  }, [search, sortBy, filterSelectedCat, product]);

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
          name={sortBy}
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
          id="category"
          name={filterSelectedCat}
          value={filterSelectedCat}
          onChange={handleFilterProductsByCat}
          options={catOptions}
        />
      </div>
      <div>
        <ProductsList
          newProduct={newProduct}
          setNewProduct={setNewProduct}
          setProduct={setProduct}
        />
      </div>
    </div>
  );
}

export default FilterProducts;

export function ProductsList({ newProduct, setNewProduct, setProduct }) {
  const onDelete = (id) => {
    const updatedProducts = newProduct.filter((item) => item.id !== id);
    setProduct(updatedProducts);
    setNewProduct(updatedProducts);
  };

  return (
    <div className="whitespace-nowrap overflow-auto ">
      <h2 className="font-bold text-gray-500 mb-5 border-b border-b-gray-500 text-sm lg:text-lg">
        Product List
      </h2>
      {newProduct.map((item) => {
        return (
          <ProductsFilteredRow key={item.id} item={item} onDelete={onDelete} />
        );
      })}
    </div>
  );
}
