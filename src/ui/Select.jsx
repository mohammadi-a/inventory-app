function Select({
  label,
  name,
  value,
  onChange,
  options,
  style,
  placeHolder = "",
  labelStyle = "",
}) {
  return (
    <div className={style}>
      <label htmlFor={name} className={`block text-gray-700 ${labelStyle}`}>
        {label}
      </label>
      <select
        id={name}
        name={name}
        onChange={onChange}
        value={value}
        className="textField__input py-2 w-auto"
      >
        {placeHolder}
        {options.map((option) => (
          <option
            key={option.title}
            value={option.value}
            className="bg-gray-300"
          >
            {option.title}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
