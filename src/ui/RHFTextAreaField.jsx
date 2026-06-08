function RHFTextField({
  label,
  name,
  type = "text",
  register,
  required,
  validationSchema = {},
  errors,
  style,
  labelStyle = "",
}) {
  return (
    <div className={style}>
      <label className={`block text-gray-700 ${labelStyle}`} htmlFor={name}>
        {label} {required && <span className="text-error">*</span>}
      </label>
      <textarea
        className="textField__input w-full"
        name={name}
        {...register(name, validationSchema)}
        type={type}
        autoComplete="off"
      />
      {errors && errors[name] && (
        <span className="text-error block text-sm mt-2">
          {errors[name]?.message}
        </span>
      )}
    </div>
  );
}

export default RHFTextField;
