import clsx from "clsx";

/**
 * Reusable text input field
 *
 * @param {object} props
 * @param {string} props.placeholder - Placeholder text
 * @param {boolean} props.isInvalid - Shows error styles
 * @param {string} props.name - Input name
 * @param {string} props.defaultValue - Initial input value
 * @param {boolean} props.required - Makes input required
 *
 * @returns {JSX.Element}
 */

const TextField = ({
  placeholder,
  isInvalid,
  name,
  required,
  defaultValue,
}) => {
  return (
    <div className="relative flex min-w-80 flex-1 items-center">
      {isInvalid && (
        <span className="absolute right-4 text-body-l text-red">
          Can’t be empty
        </span>
      )}
      <input
        type="text"
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        className={clsx(
          "w-full rounded-[4px] border border-medium-grey/25 py-2 pl-4 text-body-l",
          {
            "border-red pr-32": isInvalid,
            "pr-4": !isInvalid,
          },
        )}
      />
    </div>
  );
};
export default TextField;
