"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import { Loader2 } from "lucide-react";
import { buildModel, loadFont, type BuiltModel } from "./build-model";
import type { CustomSpec } from "@/lib/customizer";

export type PreviewHandle = {
  /** Small JPEG of the current view, for the cart thumbnail. */
  snapshot: () => string | null;
  /** Binary STL of the current model, in mm, Z up. */
  exportStl: () => Blob | null;
};

type Props = {
  spec: CustomSpec;
  onBuilt?: (info: { size: BuiltModel["size"]; shrunk: boolean }) => void;
};

/** Interactive preview: drag to rotate, pinch or scroll to zoom. */
const Preview3D = forwardRef<PreviewHandle, Props>(function Preview3D({ spec, onBuilt }, ref) {
  const mount = useRef<HTMLDivElement>(null);
  const three = useRef<{
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    holder: THREE.Group;
    model: BuiltModel | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState<string | null>(null);
  const onBuiltRef = useRef(onBuilt);
  useEffect(() => {
    onBuiltRef.current = onBuilt;
  });

  // One renderer for the life of the page.
  useEffect(() => {
    const el = mount.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    } catch {
      setFailed("Your browser can't show the 3D preview, but you can still order. We print exactly what you choose.");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.touchAction = "none";

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a99, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(60, 120, 90);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 0.8);
    rim.position.set(-80, 40, -60);
    scene.add(rim);

    const camera = new THREE.PerspectiveCamera(35, 1, 1, 5000);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;

    // Models are built Z-up (print orientation); the scene is Y-up.
    const holder = new THREE.Group();
    holder.rotation.x = -Math.PI / 2;
    scene.add(holder);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();

    renderer.setAnimationLoop(() => {
      controls.update();
      renderer.render(scene, camera);
    });
    three.current = { renderer, scene, camera, controls, holder, model: null };

    return () => {
      observer.disconnect();
      renderer.setAnimationLoop(null);
      controls.dispose();
      three.current?.model?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      three.current = null;
    };
  }, []);

  // Rebuild the model whenever the design changes.
  const { design, size, text, font, textColor, baseColor } = spec;
  useEffect(() => {
    if (!text.trim()) return;
    let cancelled = false;
    const current = { design, size, text, font, textColor, baseColor };
    setLoading(true);
    loadFont(font)
      .then((f) => {
        const t = three.current;
        if (cancelled || !t) return;
        const first = !t.model;
        const prevDesign = t.model?.group.userData.design;
        t.model?.dispose();
        t.holder.clear();
        const model = buildModel(f, current);
        model.group.userData.design = design;
        // Centre the print on the origin.
        const box = new THREE.Box3().setFromObject(model.group);
        const centre = box.getCenter(new THREE.Vector3());
        model.group.position.sub(centre);
        t.holder.add(model.group);
        t.model = model;
        if (first || prevDesign !== design) frame(t.camera, t.controls, model, design);
        onBuiltRef.current?.({ size: model.size, shrunk: model.shrunk });
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) setFailed("Couldn't load that font. Check your connection and try again.");
      });
    return () => {
      cancelled = true;
    };
  }, [design, size, text, font, textColor, baseColor]);

  useImperativeHandle(ref, () => ({
    snapshot() {
      const t = three.current;
      if (!t) return null;
      t.renderer.render(t.scene, t.camera);
      const src = t.renderer.domElement;
      const out = document.createElement("canvas");
      const s = 240;
      out.width = s;
      out.height = s;
      const ctx = out.getContext("2d")!;
      ctx.fillStyle = "#f3f1ee";
      ctx.fillRect(0, 0, s, s);
      const scale = Math.max(s / src.width, s / src.height);
      const w = src.width * scale;
      const h = src.height * scale;
      ctx.drawImage(src, (s - w) / 2, (s - h) / 2, w, h);
      return out.toDataURL("image/jpeg", 0.8);
    },
    exportStl() {
      const model = three.current?.model;
      if (!model) return null;
      const g = model.group.clone();
      g.position.set(0, 0, 0);
      g.updateMatrixWorld(true);
      const data = new STLExporter().parse(g, { binary: true }) as DataView;
      return new Blob([data.buffer as ArrayBuffer], { type: "model/stl" });
    },
  }));

  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-surface to-surface-2 sm:aspect-[4/3]">
      <div ref={mount} className="absolute inset-0" />
      {failed ? (
        <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-sm text-muted-foreground">
          {failed}
        </p>
      ) : (
        loading && (
          <div className="pointer-events-none absolute top-4 right-4 flex items-center gap-2 rounded-full bg-background/80 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Building preview
          </div>
        )
      )}
      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/80 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
        Drag to rotate · pinch to zoom
      </p>
    </div>
  );
});

export default Preview3D;

/** Points the camera at a fresh model: a three-quarter view from the front. */
function frame(camera: THREE.PerspectiveCamera, controls: OrbitControls, model: BuiltModel, design: string) {
  const radius = Math.max(model.size.x, model.size.y, model.size.z) / 2;
  const dist = radius / Math.tan((camera.fov * Math.PI) / 360) + radius * 0.8;
  const dir = design === "keychain" ? new THREE.Vector3(0.15, 0.75, 0.65) : new THREE.Vector3(0.35, 0.35, 0.87);
  camera.position.copy(dir.normalize().multiplyScalar(dist));
  controls.target.set(0, 0, 0);
  controls.minDistance = radius * 1.2;
  controls.maxDistance = dist * 3;
  controls.update();
}
