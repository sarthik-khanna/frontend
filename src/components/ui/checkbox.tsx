import { CheckIcon } from "@phosphor-icons/react/ssr";
import { cx } from "@/lib/cx";

type CheckboxProps = {
  checked: boolean;
  onChange: () => void;
  label: string;
  disabled?: boolean;
  size?: 18 | 20;
};

/** Native checkbox under a drawn box, so keyboard and screen readers just work. */
export function Checkbox({ checked, onChange, label, disabled, size = 20 }: CheckboxProps) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <input
        type="checkbox"
        aria-label={label}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className={cx(
          "size-full appearance-none rounded-[5px]",
          disabled && "border-[1.5px] border-line bg-sand",
          !disabled && checked && "cursor-pointer bg-ink",
          !disabled && !checked && "cursor-pointer border-[1.5px] border-line-strong bg-white",
        )}
      />
      {checked && (
        <CheckIcon
          size={12}
          weight="bold"
          aria-hidden
          className={cx("pointer-events-none absolute inset-0 m-auto", disabled ? "text-disabled" : "text-white")}
        />
      )}
    </span>
  );
}
