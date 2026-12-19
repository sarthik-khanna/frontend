export type Size = Readonly<{ width: number; height: number }>;
export type Point = Readonly<{ x: number; y: number }>;

/** Scale at which an image exactly covers a square of the given side. */
export function coverScale(image: Size, side: number): number {
  return Math.max(side / image.width, side / image.height);
}

/** Keeps the crop circle inside the image while panning or zooming. */
export function clampOffset(offset: Point, image: Size, scale: number, circle: number): Point {
  const limitX = Math.max(0, (image.width * scale - circle) / 2);
  const limitY = Math.max(0, (image.height * scale - circle) / 2);
  return {
    x: Math.min(limitX, Math.max(-limitX, offset.x)),
    y: Math.min(limitY, Math.max(-limitY, offset.y)),
  };
}

/** The square of source pixels that sits under the crop circle. */
export function sourceRect(offset: Point, image: Size, scale: number, circle: number) {
  const side = circle / scale;
  return {
    x: image.width / 2 - offset.x / scale - side / 2,
    y: image.height / 2 - offset.y / scale - side / 2,
    side,
  };
}
