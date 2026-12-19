import { CheckIcon } from "@phosphor-icons/react/ssr";

type ToastProps = { message: string; onUndo?: () => void };

export function Toast({ message, onUndo }: ToastProps) {
  return (
    <div
      role="status"
      className="animate-rise fixed bottom-8 left-1/2 z-40 flex max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-success px-4 py-3 text-[13px] font-medium text-white shadow-[0_8px_24px_rgb(0_0_0/0.25)]"
    >
      <CheckIcon size={16} aria-hidden />
      {message}
      {onUndo && (
        <button type="button" onClick={onUndo} className="font-semibold underline underline-offset-2">
          Undo
        </button>
      )}
    </div>
  );
}
