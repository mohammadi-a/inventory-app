function RHFSelect({
  label,
  name,
  register,
  required,
  validationSchema = {},
  errors,
  options,
  style,
  width = "",
  labelStyle = "",
}) {
  return (
    <div className={style}>
      <label htmlFor={name} className={`block text-gray-700 ${labelStyle}`}>
        {label} {required && <span className="text-error">*</span>}
      </label>
      <select
        id={name}
        name={name}
        {...register(name, validationSchema)}
        className={`textField__input ${width}`}
      >
        <option value="" className="bg-gray-300">
          select a category
        </option>
        {options.map((option) => (
          <option key={option.title} value={option.value} className="bg-gray-300">
            {option.title}
          </option>
        ))}
      </select>
      {errors && errors[name] && (
        <span className="text-error block text-sm mt-2">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
}

export default RHFSelect;
