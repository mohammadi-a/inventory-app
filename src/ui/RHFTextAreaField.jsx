function RHFTextAreaField({
  label,
  name,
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
        id={name}
        name={name}
        {...register(name, validationSchema)}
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

export default RHFTextAreaField;
