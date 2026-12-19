import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

type UnsavedModalProps = {
  /** What changed, for example "weekly hours". */
  changed: string;
  saving: boolean;
  onDiscard: () => void;
  onSave: () => void;
  onKeepEditing: () => void;
};

export function UnsavedModal(props: UnsavedModalProps) {
  const { changed, saving, onDiscard, onSave, onKeepEditing } = props;
  return (
    <Modal
      label="Save changes to availability?"
      onClose={onKeepEditing}
      className="shadow-float m-auto w-[440px] max-w-full rounded-[18px] bg-white p-7"
    >
      <h2 className="text-[20px] font-semibold">Save changes to availability?</h2>
      <p className="mt-2 text-[14px] leading-[21px] text-secondary">
        You changed your {changed}. If you leave now, these changes won’t be saved.
      </p>
      <div className="mt-5 flex gap-2.5">
        <Button variant="outline" size="md" onClick={onDiscard} className="flex-1">
          Discard
        </Button>
        <Button size="md" disabled={saving} onClick={onSave} className="flex-1">
          {saving ? "Saving…" : "Save and leave"}
        </Button>
      </div>
      <button
        type="button"
        onClick={onKeepEditing}
        className="mt-4 w-full text-center text-[13px] font-medium text-secondary"
      >
        Keep editing
      </button>
    </Modal>
  );
}
