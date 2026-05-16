import { cva } from "class-variance-authority";

/**
 * Reusable button component
 * ➜ A reusable button component with multiple variants and sizes
 *
 * @param {object} props
 * ➜ Object containing all component props
 *
 * @param {React.ReactNode} props.children
 * ➜ Content rendered inside the button
 *
 * Example:
 * <Button>Save</Button>
 *
 * @param {"primary" | "secondary" | "destructive"} [props.variant]
 * ➜ Controls the visual style of the button
 *
 * primary
 * ➜ Main purple button
 *
 * secondary
 * ➜ Light secondary button
 *
 * destructive
 * ➜ Red danger/delete button
 *
 * [] means the prop is optional
 *
 * @param {"sm" | "lg"} [props.size]
 * ➜ Controls button size
 *
 * sm
 * ➜ Small button
 *
 * lg
 * ➜ Large button
 *
 * @param {boolean} [props.isFullWidth]
 * ➜ Makes the button take the full width of its container
 *
 * true
 * ➜ width: 100%
 *
 * @param {boolean} [props.isDisabled]
 * ➜ Disables button interaction
 *
 * true
 * ➜ Prevents clicking and reduces opacity
 *
 * @param {string} [props.className]
 * ➜ Additional custom Tailwind classes
 *
 * Example:
 * className="mt-4"
 *
 * @returns {JSX.Element}
 * ➜ Returns a React JSX element
 */
const button = cva("rounded-full px-6 duration-200 text-[13px] font-bold", {
  variants: {
    variant: {
      primary: "text-white bg-main-purple hover:bg-main-purple-hover",
      secondary: "text-main-purple bg-main-purple/10 hover:bg-main-purple/25",
      destructive: " bg-red text-white hover:bg-red-hover ",
    },
    size: {
      sm: "h-10",
      lg: "h-12",
    },
    isFullWidth: {
      true: "w-full",
    },
    isDisabled: {
      true: "cursor-not-allowed opacity-25 hover:bg-main-purple",
    },
  },

  defaultVariants: {
    variant: "primary",
    size: "lg",
  },
});

/**
 * Reusable button component
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {"primary" | "secondary" | "destructive"} [props.variant]
 * @param {"sm" | "lg"} [props.size]
 * @param {boolean} [props.isFullWidth]
 * @param {boolean} [props.isDisabled]
 * @param {string} [props.className]
 *
 * @returns {JSX.Element}
 */
const Button = ({
  children,
  variant,
  size,
  isFullWidth,
  className,
  isDisabled,
  ...props
}) => {
  return (
    <button
      className={button({ variant, size, isFullWidth, className, isDisabled })}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
