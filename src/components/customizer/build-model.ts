// Builds the printable model for a name design. Units are millimetres, Z is up
// (print orientation), so the same meshes feed both the preview and the STL export.
import * as THREE from "three";
import { Font } from "three/addons/loaders/FontLoader.js";
import { TTFLoader } from "three/addons/loaders/TTFLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { customizerColors, fontUrl, type CustomizerFontId } from "@/config/customizer";
import { sizeOf, type CustomSpec } from "@/lib/customizer";

const fonts = new Map<CustomizerFontId, Promise<Font>>();

export function loadFont(id: CustomizerFontId): Promise<Font> {
  let p = fonts.get(id);
  if (!p) {
    p = new TTFLoader().loadAsync(fontUrl(id)).then((json) => new Font(json as never));
    p.catch(() => fonts.delete(id));
    fonts.set(id, p);
  }
  return p;
}

const hex = (id: string) => customizerColors.find((c) => c.id === id)?.hex ?? "#ffffff";

function material(colorId: string) {
  return new THREE.MeshStandardMaterial({
    color: hex(colorId),
    roughness: 0.55,
    metalness: colorId === "gold" ? 0.45 : 0,
  });
}

/** A rounded rectangle (or stadium, when r is half the height) in the XY plane. */
function roundedRect(x0: number, y0: number, x1: number, y1: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(x0 + r, y0);
  s.lineTo(x1 - r, y0);
  s.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x1, y1 - r);
  s.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2, false);
  s.lineTo(x0 + r, y1);
  s.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x0, y0 + r);
  s.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

export type BuiltModel = {
  group: THREE.Group;
  /** Overall size of the print in mm. */
  size: { x: number; y: number; z: number };
  /** True when a long name was shrunk to fit the design's maximum width. */
  shrunk: boolean;
  dispose: () => void;
};

/** Text shapes scaled to the design's letter height (or narrower, to fit), centred on the origin. */
function textGeometry(font: Font, spec: CustomSpec, depth: number) {
  const size = sizeOf(spec);
  const probe = new TextGeometry(spec.text, { font, size: 10, depth, curveSegments: 6 });
  probe.computeBoundingBox();
  const bb = probe.boundingBox!;
  const w = bb.max.x - bb.min.x;
  const h = bb.max.y - bb.min.y;
  const scale = Math.min(size.letterMm / h, size.maxWidthMm / w);
  probe.translate(-(bb.min.x + w / 2), -(bb.min.y + h / 2), 0);
  probe.scale(scale, scale, 1);
  return { geometry: probe, w: w * scale, h: h * scale, shrunk: size.maxWidthMm / w < size.letterMm / h };
}

export function buildModel(font: Font, spec: CustomSpec): BuiltModel {
  const group = new THREE.Group();
  const textMat = material(spec.textColor);
  const baseMat = material(spec.baseColor);
  const geometries: THREE.BufferGeometry[] = [];

  let shrunk: boolean;
  if (spec.design === "keychain") {
    const base = 3;
    const raise = 2;
    const pad = 3;
    const text = textGeometry(font, spec, raise);
    shrunk = text.shrunk;
    const halfH = text.h / 2 + pad;
    // Backing plate with a ring hole at its left end, clear of the letters.
    const holeR = 2.6;
    const ringW = 2 * holeR + 5;
    const xL = -text.w / 2 - pad / 2 - ringW;
    const shape = roundedRect(xL, -halfH, text.w / 2 + pad, halfH, Math.min(5, halfH));
    const hole = new THREE.Path();
    hole.absarc(xL + ringW / 2, 0, holeR, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    const backing = new THREE.ExtrudeGeometry(shape, { depth: base, bevelEnabled: false, curveSegments: 24 });
    text.geometry.translate(0, 0, base);
    geometries.push(backing, text.geometry);
    group.add(new THREE.Mesh(backing, baseMat), new THREE.Mesh(text.geometry, textMat));
  } else {
    const baseH = 6;
    const sink = 1.5;
    const textDepth = 6;
    const text = textGeometry(font, spec, textDepth);
    shrunk = text.shrunk;
    // Stand the letters up: text height goes along Z, thickness along Y.
    text.geometry.rotateX(Math.PI / 2);
    text.geometry.translate(0, textDepth / 2, baseH - sink + text.h / 2);
    const depth = 22;
    const shape = roundedRect(-text.w / 2 - 8, -depth / 2, text.w / 2 + 8, depth / 2, 4);
    const base = new THREE.ExtrudeGeometry(shape, { depth: baseH, bevelEnabled: false, curveSegments: 12 });
    geometries.push(base, text.geometry);
    group.add(new THREE.Mesh(base, baseMat), new THREE.Mesh(text.geometry, textMat));
  }

  const box = new THREE.Box3().setFromObject(group);
  const s = box.getSize(new THREE.Vector3());
  return {
    group,
    size: { x: s.x, y: s.y, z: s.z },
    shrunk,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      textMat.dispose();
      baseMat.dispose();
    },
  };
}
