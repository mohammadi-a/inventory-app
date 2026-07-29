import useProdAndCat from "../../context/ProdAndCatContext";
import RHFTextField from "../../ui/RHFTextField";
import RHFTextAreaField from "../../ui/RHFTextAreaField"
import { useForm } from "react-hook-form";

function CreateCategoryForm({ open, setOpen }) {
  const { setCategory } = useProdAndCat();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  
  const onSubmit = (data) => {
    setCategory((prev) => [...prev, {...data }]);
     reset();
  };

  return (
    <div className={`${open ? "" : "hidden"}`}>
      <h2 className="text-sm lg:text-lg text-gray-700 font-bold">
        Add New Category
      </h2>
      <form
        className="bg-gray-300 p-4 rounded-xl flex flex-col gap-y-4 text-sm lg:text-lg"
        onSubmit={handleSubmit(onSubmit)}
      >
        <RHFTextField
          label="title"
          name="title"
          register={register}
          required
          validationSchema={{
            required: "title required",
          }}
          errors={errors}
        />
        <RHFTextAreaField
          label="description"
          name="description"
          register={register}
          required
          validationSchema={{
            required: "description required",
          }}
          errors={errors}
        />
        <div className="flex gap-x-2 justify-center items-center">
          <button
            type="button"
            onClick={() => {
              setOpen((prev) => !prev);
            }}
            className="btn btn--secondary w-full text-sm lg:text-lg"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn--primary w-full text-sm lg:text-lg"
          >
            Add Category
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateCategoryForm;
