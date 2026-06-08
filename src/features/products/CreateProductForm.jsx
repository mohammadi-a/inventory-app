import RHFTextField from "../../ui/RHFTextField";
import RHFSelect from "../../ui/RHFSelect"
import { useEffect } from "react";
import useProdAndCat from "../../context/ProdAndCatContext";
import { useForm } from "react-hook-form";

function CreateProductForm({ setNewProduct }) {
  const { product, setProduct, category } = useProdAndCat();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
      setProduct((prev) => [
        ...prev,
        {
          id: Math.random(),
          createdAt: new Date().toISOString(),
         ...data,
        },
      ]);
     reset();
  };

  useEffect(() => {
    setNewProduct(product);
  }, [product]);

  return (
    <div>
      <h2 className="text-sm lg:text-lg text-gray-700 font-bold">
        Add New Product
      </h2>
      <form
        className="bg-gray-300 p-4 rounded-xl flex flex-col gap-y-4 text-sm lg:text-lg"
        onSubmit={handleSubmit(onSubmit)}
      >
        <RHFTextField
          label="title"
          name="title"
          labelStyle="pb-2 "
          register={register}
          required
          validationSchema={{
            required: "title required",
          }}
          errors={errors}
        />
        <RHFTextField
          label="quantity"
          name="quantity"
          type="number"
          labelStyle="pb-2 "
          register={register}
          required
          validationSchema={{
            required: "a number for quantity required",
          }}
          errors={errors}
        />
        <RHFSelect
          width={"w-full"}
          label="category"
          id="category"
          name="prodCategory"
          options={category}
          labelStyle="pb-2 "
          register={register}
          required
          validationSchema={{
            required: "category required",
          }}
          errors={errors}
        />
        <button
          type="submit"
          className="btn btn--primary w-full text-sm lg:text-lg"
        >
          Add New Product
        </button>
      </form>
    </div>
  );
}

export default CreateProductForm;
