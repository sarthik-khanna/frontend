"use client";

import { ImageIcon, WarningIcon } from "@phosphor-icons/react";
import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Modal } from "@/components/ui/modal";
import { clampOffset, coverScale, sourceRect, type Point, type Size } from "@/lib/crop";

const FRAME = 376;
const CIRCLE = 280;
const OUTPUT = 300;
const MAX_ZOOM = 3;
const KEY_STEP = 10;
const ORIGIN: Point = { x: 0, y: 0 };
const ARROWS: Readonly<Record<string, Point>> = {
  ArrowLeft: { x: -KEY_STEP, y: 0 },
  ArrowRight: { x: KEY_STEP, y: 0 },
  ArrowUp: { x: 0, y: -KEY_STEP },
  ArrowDown: { x: 0, y: KEY_STEP },
};

type PhotoDialogProps = { title: string; hint: string; onClose: () => void; children: ReactNode };

function PhotoDialog({ title, hint, onClose, children }: PhotoDialogProps) {
  return (
    <Modal
      label={title}
      onClose={onClose}
      scrimClassName="flex p-4"
      className="type-inter m-auto flex w-[440px] max-w-full flex-col items-center rounded-[20px] bg-white p-8 text-center shadow-float"
    >
      <h2 className="text-[24px] font-bold text-primary">{title}</h2>
      <p className="mt-4 text-[14px] text-secondary">{hint}</p>
      {children}
    </Modal>
  );
}

type DialogActionsProps = { onCancel: () => void; onConfirm: () => void; confirm: string };

function DialogActions({ onCancel, onConfirm, confirm }: DialogActionsProps) {
  return (
    <div className="flex w-full gap-3 font-medium">
      <button type="button" onClick={onCancel} className="h-12 flex-1 text-[14px] text-secondary">
        Cancel
      </button>
      <button type="button" onClick={onConfirm} className="h-12 w-[206px] rounded-lg bg-ink text-[16px] text-white hover:bg-ink-raised">
        {confirm}
      </button>
    </div>
  );
}

type UploadFailedProps = { onCancel: () => void; onRetry: () => void };

export function UploadFailed({ onCancel, onRetry }: UploadFailedProps) {
  return (
    <PhotoDialog title="Upload failed" hint="Check your connection and try again." onClose={onCancel}>
      <div className="mt-5 mb-5 flex aspect-square w-full flex-col items-center justify-center gap-4 rounded-xl bg-sand">
        <span className="flex size-14 items-center justify-center rounded-full bg-white">
          <WarningIcon size={28} aria-hidden />
        </span>
        <p className="text-[14px] font-medium text-primary">Upload failed</p>
      </div>
      <DialogActions onCancel={onCancel} onConfirm={onRetry} confirm="Try Again" />
    </PhotoDialog>
  );
}

type CropPhotoProps = {
  src: string;
  onCancel: () => void;
  onSave: (dataUrl: string) => void;
  onError: () => void;
};

export function CropPhoto({ src, onCancel, onSave, onError }: CropPhotoProps) {
  const image = useRef<HTMLImageElement>(null);
  const drag = useRef<{ pointer: Point; offset: Point } | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState(ORIGIN);
  const scale = size ? coverScale(size, FRAME) * zoom : 1;

  const move = (next: Point) => size && setOffset(clampOffset(next, size, scale, CIRCLE));

  function handleZoom(next: number) {
    if (!size) return;
    const ratio = next / zoom;
    const scaled = { x: offset.x * ratio, y: offset.y * ratio };
    setZoom(next);
    setOffset(clampOffset(scaled, size, coverScale(size, FRAME) * next, CIRCLE));
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointer: { x: event.clientX, y: event.clientY }, offset };
  }

  function handlePointerMove(event: PointerEvent) {
    if (!drag.current) return;
    const { pointer, offset: from } = drag.current;
    move({ x: from.x + event.clientX - pointer.x, y: from.y + event.clientY - pointer.y });
  }

  function handleKeyDown(event: KeyboardEvent) {
    const step = ARROWS[event.key];
    if (!step) return;
    event.preventDefault();
    move({ x: offset.x + step.x, y: offset.y + step.y });
  }

  function handleSave() {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!size || !image.current || !context) {
      onError();
      return;
    }
    canvas.width = OUTPUT;
    canvas.height = OUTPUT;
    const { x, y, side } = sourceRect(offset, size, scale, CIRCLE);
    context.drawImage(image.current, x, y, side, side, 0, 0, OUTPUT, OUTPUT);
    onSave(canvas.toDataURL("image/jpeg", 0.9));
  }

  return (
    <PhotoDialog title="Crop your photo" hint="For best results, use a PNG or JPG image at least 300 × 300px." onClose={onCancel}>
      <div
        role="group"
        aria-label="Drag or use the arrow keys to position your photo"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        onKeyDown={handleKeyDown}
        className="relative mt-5 aspect-square w-full cursor-grab touch-none overflow-hidden rounded-xl bg-sand select-none active:cursor-grabbing"
      >
        {/* A local object URL: next/image has nothing to optimise here. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={image}
          src={src}
          alt="Your upload"
          draggable={false}
          onLoad={(event) =>
            setSize({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })
          }
          onError={onError}
          className="absolute top-1/2 left-1/2 max-w-none"
          style={{
            width: size ? size.width * scale : undefined,
            transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 m-auto rounded-full border-2 border-white shadow-[0_0_0_400px_rgb(0_0_0/0.35)]"
          style={{ width: CIRCLE, height: CIRCLE }}
        />
      </div>
      <div className="my-5 flex w-full items-center gap-4 text-primary">
        <ImageIcon size={16} aria-hidden />
        <input
          type="range"
          aria-label="Zoom"
          min={1}
          max={MAX_ZOOM}
          step={0.01}
          value={zoom}
          onChange={(event) => handleZoom(Number(event.target.value))}
          className="h-1 flex-1 cursor-pointer appearance-none rounded-full bg-line [&::-moz-range-thumb]:size-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#d0cecb] [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#d0cecb]"
        />
        <ImageIcon size={20} aria-hidden />
      </div>
      <DialogActions onCancel={onCancel} onConfirm={handleSave} confirm="Save Photo" />
    </PhotoDialog>
  );
}
