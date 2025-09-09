// components/RoomStudio.jsx
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Stage, Layer, Group, Image as KImage, Transformer, Rect } from "react-konva";

/* ---------------- tiny image loader ---------------- */
function useImage(url) {
  const [img, setImg] = useState(null);
  useEffect(() => {
    if (!url) return;
    const i = new window.Image();
    i.crossOrigin = "anonymous";
    i.onload = () => setImg(i);
    i.src = url;
  }, [url]);
  return [img];
}

/* ---------------- rotate dial button ---------------- */
function RotateDial({ value = 0, onChange }) {
  const ref = useRef(null);
  const vRef = useRef(value);
  useEffect(() => {
    vRef.current = value;
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let dragging = false;
    let startAngle = 0;
    let startValue = 0;

    const ang = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      return (Math.atan2(y, x) * 180) / Math.PI;
    };

    const down = (e) => {
      dragging = true;
      startAngle = ang(e);
      startValue = vRef.current;
      e.preventDefault();
    };
    const move = (e) => {
      if (!dragging) return;
      onChange(startValue + (ang(e) - startAngle));
    };
    const up = () => {
      dragging = false;
    };

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [onChange]);

  return (
    <button
      ref={ref}
      type="button"
      title="Rotate (drag)"
      className="h-9 w-9 grid place-items-center rounded-full bg-white
                 border border-black/10 shadow-[0_6px_18px_rgba(0,0,0,.12)]"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" strokeWidth="1.8">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    </button>
  );
}

/* -------------- four-sided crop overlay (in crop-space) -------------- */
function CropOverlay({ crop, imgW, imgH, onChange }) {
  const MIN = 10;
  const { x, y, width: w, height: h } = crop;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const Handle = ({ side }) => {
    const pos = {
      left:   { x: 0,   y: h / 2 },
      right:  { x: w,   y: h / 2 },
      top:    { x: w / 2, y: 0 },
      bottom: { x: w / 2, y: h },
    }[side];

    return (
      <Rect
        x={pos.x - 6}
        y={pos.y - 6}
        width={12}
        height={12}
        cornerRadius={3}
        fill="#10b981"
        draggable
        /* stop events reaching the parent Group/Stage */
        onMouseDown={(e) => { e.cancelBubble = true; }}
        onTouchStart={(e) => { e.cancelBubble = true; }}
        onDragStart={(e) => { e.cancelBubble = true; }}
        dragBoundFunc={(p) => {
          if (side === "left")   return { x: clamp(p.x, -6, w - MIN - 6), y: pos.y - 6 };
          if (side === "right")  return { x: clamp(p.x, MIN - 6, (imgW - x) - 6), y: pos.y - 6 };
          if (side === "top")    return { x: pos.x - 6, y: clamp(p.y, -6, h - MIN - 6) };
          return { x: pos.x - 6, y: clamp(p.y, MIN - 6, (imgH - y) - 6) };
        }}
        onDragMove={(e) => {
          e.cancelBubble = true;
          const lx = e.target.x() + 6;
          const ly = e.target.y() + 6;

          if (side === "left") {
            const newX = clamp(x + lx, 0, x + w - MIN);
            onChange({ x: newX, y, width: x + w - newX, height: h });
          } else if (side === "right") {
            const newW = clamp(lx, MIN, imgW - x);
            onChange({ x, y, width: newW, height: h });
          } else if (side === "top") {
            const newY = clamp(y + ly, 0, y + h - MIN);
            onChange({ x, y: newY, width: w, height: y + h - newY });
          } else {
            const newH = clamp(ly, MIN, imgH - y);
            onChange({ x, y, width: w, height: newH });
          }
        }}
      />
    );
  };

  return (
    <>
      <Rect x={0} y={0} width={w} height={h}
            stroke="#10b981" strokeWidth={2} dash={[6, 4]} listening={false}/>
      <Handle side="left" />
      <Handle side="right" />
      <Handle side="top" />
      <Handle side="bottom" />
    </>
  );
}

/* ---------------- one furniture item ---------------- */
function Sprite({ item, isSelected, onSelect, onChange, registerRef, cropMode }) {
  const [img] = useImage(item.src);
  const trRef = useRef(null);
  const gRef  = useRef(null);

  // default crop = full bitmap
  useEffect(() => {
    if (!img) return;
    if (!item.crop || item.crop.width == null) {
      onChange({ ...item, crop: { x: 0, y: 0, width: img.width, height: img.height } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [img]);

  // track node for HUD
  useEffect(() => {
    registerRef?.(item.id, gRef.current);
    return () => registerRef?.(item.id, null);
  }, [registerRef, item.id]);

  // attach transformer when selected and NOT cropping
  useEffect(() => {
    if (isSelected && !cropMode && trRef.current && gRef.current) {
      trRef.current.nodes([gRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected, cropMode]);

  const imgW = img?.width ?? 1;
  const imgH = img?.height ?? 1;
  const crop  = item.crop ?? { x: 0, y: 0, width: imgW, height: imgH };

  return (
    <>
      {/* note: comment moved above props to avoid JSX parse issues */}
      <Group
        ref={gRef}
        x={item.x}
        y={item.y}
        rotation={item.rotation}
        scaleX={(item.flipX ? -1 : 1) * (item.scale ?? 1)}
        scaleY={item.scale ?? 1}
        draggable={!cropMode}
        onDragEnd={(e) => onChange({ ...item, x: e.target.x(), y: e.target.y() })}
        onMouseDown={onSelect}
        onTap={onSelect}
        clipFunc={(ctx) => {
          ctx.rect(crop.x, crop.y, crop.width, crop.height);
        }}
      >
        {/* draw the FULL bitmap at (0,0); clip reveals the crop */}
        <KImage image={img} x={0} y={0} width={imgW} height={imgH} hitStrokeWidth={16} />

        {/* crop overlay sits at crop.x / crop.y so handles never "jump" */}
        {cropMode && isSelected && img && (
          <Group x={crop.x} y={crop.y} listening>
            <CropOverlay
              crop={crop}
              imgW={imgW}
              imgH={imgH}
              onChange={(next) => onChange({ ...item, crop: next })}
            />
          </Group>
        )}
      </Group>

      {/* Transformer OFF during crop to avoid tug-of-war */}
      {isSelected && !cropMode && (
        <Transformer
          ref={trRef}
          rotateEnabled
          enabledAnchors={["top-left","top-right","bottom-left","bottom-right"]}
          boundBoxFunc={(oldBox, box) => {
            const MIN = 30;
            if (Math.abs(box.width) < MIN || Math.abs(box.height) < MIN) return oldBox;
            return box;
          }}
          onTransform={() => {
            const node = gRef.current;
            onChange({ ...item, rotation: node.rotation() });
          }}
          onTransformEnd={() => {
            const node = gRef.current;
            const sx = node.scaleX();
            const newScale = Math.max(0.15, Math.abs(sx));
            const newFlipX = (item.flipX ?? false) ^ (sx < 0);
            node.scale({ x: 1, y: 1 });
            onChange({ ...item, rotation: node.rotation(), scale: newScale, flipX: newFlipX });
          }}
        />
      )}
    </>
  );
}

/* ---------------- main studio with HUD ---------------- */
export default function RoomStudio({ bg, items, setItems, size = { w: 1100, h: 560 } }) {
  const [bgImg] = useImage(bg || "");
  const [selectedId, setSelectedId] = useState(null);

  const stageRef = useRef(null);
  const nodeRefs  = useRef(new Map());
  const [hud, setHud] = useState({ show: false, x: 0, y: 0 });
  const [cropMode, setCropMode] = useState(false);

  const onChangeItem = useCallback(
    (next) => setItems((arr) => arr.map((it) => (it.id === next.id ? next : it))),
    [setItems]
  );

  const registerRef = useCallback((id, node) => {
    if (!node) nodeRefs.current.delete(id);
    else nodeRefs.current.set(id, node);
  }, []);

  const updateHudPos = useCallback(() => {
    const node  = nodeRefs.current.get(selectedId);
    const stage = stageRef.current;
    if (!node || !stage) return;

    const r = node.getClientRect({ relativeTo: stage });
    let x = r.x + r.width / 2;
    let y = r.y - 56;

    const pillHalf = 84;
    x = Math.max(pillHalf, Math.min(size.w - pillHalf, x));
    y = Math.max(8, y);
    setHud({ show: true, x, y });
  }, [selectedId, size.w]);

  useEffect(updateHudPos, [updateHudPos, items]);

  useEffect(() => {
    if (!selectedId) { setHud({ show: false, x: 0, y: 0 }); setCropMode(false); return; }
    updateHudPos();
  }, [selectedId, updateHudPos]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const h = () => updateHudPos();
    stage.on("dragmove transform", h);
    return () => stage.off("dragmove transform", h);
  }, [updateHudPos]);

  const addItem = (src) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setItems((arr) => [
      ...arr,
      { id, src, x: size.w / 2 - 120, y: size.h / 2 - 120, rotation: 0, scale: 1, flipX: false, crop: null },
    ]);
    setSelectedId(id);
  };

  useEffect(() => {
    const hAdd = (e) => addItem(e.detail.src);
    window.addEventListener("room-add-item", hAdd);
    return () => window.removeEventListener("room-add-item", hAdd);
  }, []);

  // delete via keyboard
  useEffect(() => {
    const h = (e) => {
      if ((e.key === "Backspace" || e.key === "Delete") && selectedId) {
        setItems((arr) => arr.filter((it) => it.id !== selectedId));
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [selectedId, setItems]);

  const rotateTo = (deg) =>
    setItems((arr) => arr.map((it) => (it.id === selectedId ? { ...it, rotation: deg } : it)));

  const del = () => {
    setItems((arr) => arr.filter((it) => it.id !== selectedId));
    setSelectedId(null);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-brand-200 bg-white shadow-soft">
      <div className="relative w-full" style={{ height: size.h }}>
        {/* Floating HUD (clamped) */}
        {hud.show && (
          <div className="absolute z-50 pointer-events-none"
               style={{ left: hud.x, top: hud.y, transform: "translate(-50%,0)" }}>
            <div className="pointer-events-auto flex items-center gap-2 rounded-[18px]
                            border border-black/5 bg-white/90 backdrop-blur px-3 py-2
                            shadow-[0_10px_30px_rgba(0,0,0,.12)]">
              <RotateDial
                value={items.find(i => i.id === selectedId)?.rotation ?? 0}
                onChange={(deg) => rotateTo(deg)}
              />
              <button
                type="button"
                title="Crop"
                onClick={() => setCropMode((v) => !v)}
                className={"h-9 w-9 grid place-items-center rounded-full border " +
                  (cropMode ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                            : "bg-white border-black/10 hover:bg-black/5")}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 2v16a2 2 0 0 0 2 2h16" />
                  <path d="M2 6h16a2 2 0 0 1 2 2v16" />
                </svg>
              </button>
              <button
                type="button"
                title="Delete"
                onClick={del}
                className="h-9 w-9 grid place-items-center rounded-full bg-white border
                           border-black/10 hover:bg-red-50 text-red-600"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="1.8">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6M14 11v6" />
                  <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Stage */}
        <Stage
          ref={stageRef}
          width={size.w}
          height={size.h}
          onMouseDown={(e) => e.target === e.target.getStage() && setSelectedId(null)}
          onTouchStart={(e) => e.target === e.target.getStage() && setSelectedId(null)}
        >
          {/* fixed background */}
          <Layer listening={false}>
            <Rect x={0} y={0} width={size.w} height={size.h} fill="#ffffff" />
            {bgImg && <KImage image={bgImg} x={0} y={0} width={size.w} height={size.h} listening={false} />}
          </Layer>

          {/* items */}
          <Layer>
            {items.map((it) => (
              <Sprite
                key={it.id}
                item={it}
                isSelected={it.id === selectedId}
                onSelect={() => setSelectedId(it.id)}
                onChange={onChangeItem}
                registerRef={registerRef}
                cropMode={cropMode && selectedId === it.id}
              />
            ))}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}
