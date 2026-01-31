import "./Select.scss";
export const Select = ({ id, label, name, value, options, onChange}) => {
  return (
    <div className="select-wrapper">
      {label && <label className="select__label" htmlFor={id}>{label}</label>}
      <select
        name={name}
        id={id}
        value={value}
        onChange={onChange}
        className="select"
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
};
