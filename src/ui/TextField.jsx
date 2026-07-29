function TextField({
  label,
  name,
  type = "text",
  value,
  onChange,
  style,
  labelStyle = "",
}) {
  return (
    <div className={style}>
      <label className={`block text-gray-700 ${labelStyle}`} htmlFor={name}>
        {label}
      </label>
      <input
        className="textField__input w-auto"
        value={value}
        id={name}
        name={name}
        onChange={onChange}
        type={type}
        autoComplete="off"
      />
    </div>
  );
}

export default TextField;
