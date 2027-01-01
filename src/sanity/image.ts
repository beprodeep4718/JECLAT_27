import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "./env";

/** An image field as Sanity stores it. The asset id holds the file's size: image-<hash>-<w>x<h>-<format>. */
export type SanityImage = {
  asset?: { _ref: string };
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number; width: number; height: number };
};

const builder = createImageUrlBuilder({ projectId, dataset });
const MAX = 1600;

/** The whole photo (after the editor's crop), at most 1600px on its long side, with the size it comes out at. */
export function wholeImage(image: SanityImage | undefined) {
  const size = image?.asset?._ref.match(/-(\d+)x(\d+)-/);
  if (!image?.asset || !size) return undefined;
  const { crop } = image;
  const w = Number(size[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0));
  const h = Number(size[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0));
  const scale = Math.min(1, MAX / Math.max(w, h));
  const out = { w: Math.round(w * scale), h: Math.round(h * scale) };
  return { ...out, src: builder.image(image).width(out.w).height(out.h).url() };
}

/** Cut to a shape around the focus point the editor picked. */
export function croppedImage(image: SanityImage | undefined, w: number, h: number) {
  return image?.asset ? builder.image(image).width(w).height(h).fit("crop").url() : undefined;
}

/** As uploaded, for logos: SVGs stay SVGs. */
export const plainImage = (image: SanityImage | undefined) => (image?.asset ? builder.image(image).url() : undefined);
