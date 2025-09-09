"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { LIBRARY } from "@/data/furniture"; // see section 3


const RoomStudio = dynamic(() => import("@/components/RoomStudio"), { ssr: false });

// local backgrounds (fixed)
const PRESETS = {
  living:  "/room/living.jpg",
  dining:  "/room/dining.jpg",
  bedroom: "/room/bedroom.jpeg",
};
// inside app/visualize/page.jsx, in the right editing column:

const QUICK_COLORS = ["#783224", "#D9B9B4", "#F0C35D"];

const TINTS = ["#F0C35D","#D17219","#30302E","#749950","#369E82","#36579E"];
const hexToRgb = (hex) => {
  const m = hex.replace('#','').match(/.{1,2}/g);
  const [r,g,b] = m.map((x)=>parseInt(x,16));
  return { r, g, b };
};
const cssToRgb = (css) => {
  // accepts rgb(...) or hex
  if (css.startsWith('#')) return hexToRgb(css);
  const m = css.match(/(\d+),\s*(\d+),\s*(\d+)/);
  return { r:+m[1], g:+m[2], b:+m[3] };
};


function setH(h) {
  window.dispatchEvent(new CustomEvent("room-set-color", { detail: { hue: h } }));
}
function setS(s) {
  window.dispatchEvent(
    new CustomEvent("room-set-color", { detail: { saturation: s } })
  );
}
function setB(b) {
  window.dispatchEvent(
    new CustomEvent("room-set-color", { detail: { brightness: b } })
  );
}
function tint(r, g, b, a = 0.9) {
  window.dispatchEvent(
    new CustomEvent("room-set-color", { detail: { tint: { r, g, b, a } } })
  );
}
function clearTint() {
  window.dispatchEvent(
    new CustomEvent("room-set-color", { detail: { tint: { r: 0, g: 0, b: 0, a: 0 } } })
  );
}
function flipX() {
  window.dispatchEvent(new CustomEvent("room-flip-x"));
}


// simple dominant colors (3 swatches) from central band
function extractDominant3(imgEl) {
  const W = 120, H = 120;
  const cx = document.createElement("canvas");
  cx.width = W; cx.height = H;
  const ctx = cx.getContext("2d");
  ctx.drawImage(imgEl, 0, 0, W, H);

  const sx = Math.floor(W * 0.25), sy = Math.floor(H * 0.25);
  const sw = Math.floor(W * 0.50), sh = Math.floor(H * 0.35);
  const { data } = ctx.getImageData(sx, sy, sw, sh);

  const bucket = new Map();
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3]; if (a < 10) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const R = r / 255, G = g / 255, B = b / 255;
    const max = Math.max(R, G, B), min = Math.min(R, G, B);
    const v = max, s = max === 0 ? 0 : (max - min) / max;
    if (v > 0.97 || v < 0.08 || s < 0.10) continue; // ignore whites/blacks/desat
    let h = 0;
    if (max !== min) {
      if (max === R) h = (60 * ((G - B) / (max - min)) + 360) % 360;
      else if (max === G) h = 60 * ((B - R) / (max - min)) + 120;
      else h = 60 * ((R - G) / (max - min)) + 240;
    }
    const hb = Math.round(h / 8); // 45 bins
    const sb = Math.round(s * 10);
    const key = hb + "," + sb;
    const prev = bucket.get(key) || { r:0,g:0,b:0,w:0 };
    const w = 0.5 + s;
    prev.r += r*w; prev.g += g*w; prev.b += b*w; prev.w += w;
    bucket.set(key, prev);
  }
  const sorted = [...bucket.values()].sort((a,b) => b.w - a.w).slice(0,3);
  return sorted.map(v => {
    const r = Math.round(v.r / v.w), g = Math.round(v.g / v.w), b = Math.round(v.b / v.w);
    return `rgb(${r},${g},${b})`;
  });
}
function Dial({ value = 0, onChange }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let dragging = false;

    const getAngle = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width/2;
      const cy = r.top  + r.height/2;
      const x = (e.touches?.[0]?.clientX ?? e.clientX) - cx;
      const y = (e.touches?.[0]?.clientY ?? e.clientY) - cy;
      return Math.round((Math.atan2(y, x) * 180) / Math.PI);
    };

    const down = (e) => { dragging = true; onChange?.(getAngle(e)); };
    const move = (e) => dragging && onChange?.(getAngle(e));
    const up   = () => (dragging = false);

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
    <div className="relative w-24 h-24 rounded-full"
      ref={ref}
      style={{ background: "radial-gradient(ellipse at center, #7c3aed 0, #6d28d9 60%, #4c1d95 100%)", boxShadow: "0 6px 16px rgba(124,58,237,.35)" }}
      title="Drag to rotate"
    >
      <div className="absolute inset-2 rounded-full bg-white/10" />
      <div className="absolute left-1/2 top-1/2 h-10 w-1 -translate-x-1/2 -translate-y-full bg-white rounded-full"
           style={{ transform: `translate(-50%,-100%) rotate(${value}deg)` }} />
    </div>
  );
}

export default function VisualizePage() {
  const [room, setRoom] = useState("dining"); // start on dining since you’re testing that
  const [bg, setBg] = useState(PRESETS.dining);
  const [items, setItems] = useState([]);
  const [dominant, setDominant] = useState(["#783224", "#D9B9B4", "#F0C35D"]);
  // Build category chips from the library for the current room
const categories = useMemo(
  () => Object.keys(LIBRARY?.[room] ?? {}),
  [room]
);

// Keep an active category (first one by default)
const [activeCat, setActiveCat] = useState(null);
useEffect(() => {
  setActiveCat(categories[0] ?? null);
}, [room, categories]);


  // right-panel selection
  const [selected, setSelected] = useState(null);

  // responsive stage size (wide, fixed height window)
  const canvasBox = useRef(null);
  const [size, setSize] = useState({ w: 1100, h: 560 });
  useEffect(() => {
    const el = canvasBox.current; if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      setSize({ w: Math.round(width), h: 600 }); // wider, not taller
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // room switch
  const switchRoom = (r) => {
    setRoom(r);
    setBg(PRESETS[r]);
    setItems([]); // clear items for clarity
  };

  // file upload keeps background fixed on canvas (no zoom/pan)
  const fileInputRef = useRef(null);
  const onUpload = useCallback((file) => {
    setBg(URL.createObjectURL(file));
  }, []);

  // send commands to RoomStudio
  const send = (detail) => window.dispatchEvent(new CustomEvent("room-cmd", { detail }));

  useEffect(() => {
    setActiveCat(categories[0] || null);
  }, [categories]);

  return (
    <section className="container-wide py-8">
      <h1 className="text-3xl font-semibold">Visualize your room</h1>
      <p className="text-brand-700 mt-2">Choose a room, then drag transparent furniture into place.</p>

      <div className="mt-6 grid grid-cols-1 xl:grid-cols-[320px_minmax(0,1fr)_320px] gap-6 items-start">
        {/* LEFT: room + recommendations */}
        <div className="rounded-2xl border border-brand-200 bg-white p-4 shadow-soft">
          <div className="font-medium mb-2">Room type</div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(PRESETS).map(r => (
              <button key={r}
                onClick={() => switchRoom(r)}
                className={"px-4 py-2 rounded-full border capitalize " + (room===r ? "bg-brand-900 text-white border-brand-900":"border-brand-300 hover:bg-brand-100")}
              >{r}</button>
            ))}
            <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 rounded-full border border-brand-300 hover:bg-brand-100">
              Upload photo
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" hidden
              onChange={(e)=>e.target.files?.[0] && onUpload(e.target.files[0])}/>
          </div>


          {/* recommendations */}
          <div className="mt-6">
          <div className="font-medium mb-2">Recommendations</div>

              {/* Category chips */}
              <div className="flex flex-wrap gap-2 mb-3">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCat(cat)}
                    className={
                      "px-3 py-1.5 rounded-full border text-sm " +
                      (activeCat === cat
                        ? "bg-brand-900 text-white border-brand-900"
                        : "border-brand-300 hover:bg-brand-100")
                    }
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Items for active category */}
              {activeCat && (
                <div className="grid grid-cols-2 gap-2">
                  {(LIBRARY?.[room]?.[activeCat] ?? []).map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("room-add-item", { detail: { src: opt.src } })
                        )
                      }
                      className="border rounded-xl p-2 hover:bg-brand-50 text-left"
                      title={`Add ${opt.label}`}
                    >
                      <div className="text-sm font-medium">{opt.label}</div>
                    </button>
                  ))}

                  {(!LIBRARY?.[room]?.[activeCat] ||
                    LIBRARY[room][activeCat].length === 0) && (
                    <div className="col-span-2 text-sm text-brand-600">
                      No items in this category.
                    </div>
                  )}
                </div>
              )}
          </div>
        </div>

        {/* CENTER: canvas */}
        <div ref={canvasBox} className="min-w-0">
          {/* color extraction runs on the bg only (no hex shown) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bg}
            alt=""
            className="hidden"
            crossOrigin="anonymous"
            onLoad={(e) => {
              try { setDominant(extractDominant3(e.currentTarget)); }
              catch { /* ignore CORS */ }
            }}
          />
          <RoomStudio
            bg={bg}
            items={items}
            setItems={setItems}
            size={size}
            onSelectionChange={setSelected}
          />
        </div>

      </div>
    </section>
  );
}
