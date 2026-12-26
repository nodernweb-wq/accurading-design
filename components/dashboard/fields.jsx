"use client";
import { useRef, useState } from "react";
import { useEd } from "./ctx";
import { isVideo } from "@/lib/media";
import { MEDIA } from "@/lib/mediaConfig";
import {
  compressImage,
  captureVideoFrame,
  uploadAsset,
  readMediaSize,
  toWatermark,
} from "@/lib/upload";

const inp =
  "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none transition focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30";
const lab = "mb-1 block text-xs font-semibold text-ink/70";
const btn = "press rounded-full px-3.5 py-1.5 text-xs font-bold";
const ghost = `${btn} border border-ink/20 bg-white hover:bg-sand`;

export const Group = ({ title, hint, children }) => (
  <section className="rounded-3xl bg-ivory p-4 shadow-sm md:p-6">
    <h3 className="font-display text-2xl font-bold">{title}</h3>
    {hint && <p className="mt-0.5 text-xs text-ink/60">{hint}</p>}
    <div className="mt-4 space-y-4">{children}</div>
  </section>
);

export function Text({
  path,
  label,
  hint,
  multiline,
  rows = 3,
  placeholder,
  type = "text",
  maxLength,
}) {
  const { get, set } = useEd();
  const Tag = multiline ? "textarea" : "input";
  const v = get(path) ?? "";
  return (
    <label className="block">
      <span className={lab}>{label}</span>
      <Tag
        dir="auto"
        className={inp}
        type={multiline ? undefined : type}
        rows={multiline ? rows : undefined}
        maxLength={maxLength}
        value={v}
        placeholder={placeholder}
        onChange={(e) => set(path, e.target.value)}
      />
      {(hint || maxLength) && (
        <span className="mt-1 flex justify-between gap-3 text-[11px] text-ink/50">
          <span>{hint}</span>
          {maxLength && (
            <span className="shrink-0 tabular-nums">
              {String(v).length}/{maxLength}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
export function Num({ path, label, min = 0, max = 100, hint }) {
  const { get, set } = useEd();
  return (
    <label className="block">
      <span className={lab}>{label}</span>
      <input
        className={inp}
        type="number"
        min={min}
        max={max}
        value={get(path) ?? ""}
        onChange={(e) =>
          set(path, e.target.value === "" ? min : Number(e.target.value))
        }
      />
      {hint && (
        <span className="mt-1 block text-[11px] text-ink/50">{hint}</span>
      )}
    </label>
  );
}

export function Check({ path, label }) {
  const { get, set } = useEd();
  return (
    <label className="flex items-center gap-2 text-sm">
      <input
        type="checkbox"
        className="h-4 w-4 accent-[#B8934F]"
        checked={!!get(path)}
        onChange={(e) => set(path, e.target.checked)}
      />
      {label}
    </label>
  );
}

export function Pick({ path, label, options }) {
  const { get, set } = useEd();
  return (
    <label className="block">
      <span className={lab}>{label}</span>
      <select
        className={inp}
        value={get(path) ?? ""}
        onChange={(e) => set(path, e.target.value)}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

export function StringList({ path, label, max = 20, placeholder, multiline }) {
  const { get, set } = useEd();
  const items = get(path) || [];
  const Tag = multiline ? "textarea" : "input";
  return (
    <div>
      <span className={lab}>{label}</span>
      <div className="space-y-2">
        {items.map((v, i) => (
          <div key={i} className="flex gap-2">
            <Tag
              dir="auto"
              className={inp}
              rows={multiline ? 2 : undefined}
              value={v}
              placeholder={placeholder}
              onChange={(e) =>
                set(
                  path,
                  items.map((x, j) => (j === i ? e.target.value : x)),
                )
              }
            />
            <button
              type="button"
              aria-label="Remove"
              className={`${ghost} self-start`}
              onClick={() =>
                set(
                  path,
                  items.filter((_, j) => j !== i),
                )
              }
            >
              ✕
            </button>
          </div>
        ))}
      </div>
      {items.length < max && (
        <button
          type="button"
          className={`${ghost} mt-2`}
          onClick={() => set(path, [...items, ""])}
        >
          + Add
        </button>
      )}
    </div>
  );
}

export function List({ path, label, hint, max = 20, make, title, children }) {
  const { get, set } = useEd();
  const items = get(path) || [];
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    set(path, n);
  };
  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-3">
        <div>
          <span className="text-sm font-bold">{label}</span>
          {hint && <p className="text-xs text-ink/60">{hint}</p>}
        </div>
        <span className="text-xs text-ink/50">
          {items.length}/{max}
        </span>
      </div>
      <div className="space-y-3">
        {items.map((it, i) => (
          <div
            key={i}
            className="rounded-2xl border border-ink/10 bg-white/60 p-3"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="truncate text-xs font-bold text-ink/70">
                {title ? title(it, i) : `#${i + 1}`}
              </span>
              <span className="flex shrink-0 gap-1">
                <button
                  type="button"
                  aria-label="Move up"
                  disabled={i === 0}
                  className={`${ghost} disabled:opacity-30`}
                  onClick={() => move(i, -1)}
                >
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  disabled={i === items.length - 1}
                  className={`${ghost} disabled:opacity-30`}
                  onClick={() => move(i, 1)}
                >
                  ↓
                </button>
                <button
                  type="button"
                  aria-label="Remove"
                  className={ghost}
                  onClick={() =>
                    window.confirm("Remove this item?") &&
                    set(
                      path,
                      items.filter((_, j) => j !== i),
                    )
                  }
                >
                  ✕
                </button>
              </span>
            </div>
            <div className="space-y-3">{children(`${path}.${i}`, i)}</div>
          </div>
        ))}
      </div>
      {items.length < max && (
        <button
          type="button"
          className={`${ghost} mt-3`}
          onClick={() => set(path, [...items, make()])}
        >
          + Add
        </button>
      )}
    </div>
  );
}

const IMG_ACCEPT = "image/jpeg,image/png,image/webp";
const VID_ACCEPT = "video/mp4,video/webm,video/quicktime";

export function Media({
  path,
  posterPath,
  sizePath,
  watermark = false,
  allow = "image",
  label,
  hint,
  maxW = 1600,
  alpha = false,
  format = "webp",
}) {
  const { get, set, csrf, begin, end } = useEd();
  const src = get(path) || "";
  const poster = posterPath ? get(posterPath) || "" : "";
  const video = isVideo(src);
  const [st, setSt] = useState({ pct: 0, busy: "", err: "", note: "" });
  const [auto, setAuto] = useState(true);
  const fileRef = useRef(null);
  const posterRef = useRef(null);
  const accept =
    allow === "image"
      ? IMG_ACCEPT
      : allow === "video"
        ? VID_ACCEPT
        : `${IMG_ACCEPT},${VID_ACCEPT}`;
  const fail = (err) => setSt({ pct: 0, busy: "", err, note: "" });

  async function onPick(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const isVid = file.type.startsWith("video/");
    const isImg = file.type.startsWith("image/");
    if (
      (isVid && allow === "image") ||
      (isImg && allow === "video") ||
      (!isVid && !isImg)
    )
      return fail("This file type is not allowed here.");
    if (isVid) {
      const mb = file.size / 1048576;
      if (mb > MEDIA.videoMaxMB)
        return fail(
          `This video is ${mb.toFixed(0)}MB. The maximum is ${MEDIA.videoMaxMB}MB. Compress it first (720p is plenty).`,
        );
      if (
        mb > MEDIA.videoWarnMB &&
        !window.confirm(
          `⚠️ This video is ${mb.toFixed(0)}MB.\n\nLarge videos load slowly for visitors on mobile data.\nTip: compress it first (1080p or 720p, under 30MB is usually plenty).\n\nUpload anyway?`,
        )
      )
        return;
    }
    begin();
    setSt({
      pct: 0,
      busy: isVid ? "Uploading video…" : "Uploading…",
      err: "",
      note: "",
    });
    try {
      const blob = isVid
        ? file
        : watermark
          ? await toWatermark(file)
          : await compressImage(file, { maxW, alpha, format });
      const url = await uploadAsset(
        blob,
        isVid ? "video" : "image",
        csrf,
        (pct) => setSt((s) => ({ ...s, pct })),
      );
      set(path, url);
      if (sizePath) {
        const size = await readMediaSize(file);
        set(sizePath, size || { w: 0, h: 0 });
      }
      let note = "";
      if (posterPath) {
        if (!isVid || !auto) set(posterPath, "");
        if (isVid && auto) {
          setSt((s) => ({ ...s, busy: "Creating poster…", pct: 0 }));
          try {
            set(
              posterPath,
              await uploadAsset(await captureVideoFrame(file), "image", csrf),
            );
          } catch {
            set(posterPath, "");
            note =
              "Video uploaded, but the poster could not be created automatically. Please upload a poster image.";
          }
        }
      }
      setSt({ pct: 0, busy: "", err: "", note });
    } catch (err) {
      fail(err.message || "Upload failed.");
    } finally {
      end();
    }
  }

  async function onPoster(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !file.type.startsWith("image/")) return;
    begin();
    setSt({ pct: 0, busy: "Uploading poster…", err: "", note: "" });
    try {
      set(
        posterPath,
        await uploadAsset(
          await compressImage(file, { maxW: 720 }),
          "image",
          csrf,
          (pct) => setSt((s) => ({ ...s, pct })),
        ),
      );
      setSt({ pct: 0, busy: "", err: "", note: "" });
    } catch (err) {
      fail(err.message || "Upload failed.");
    } finally {
      end();
    }
  }

  const remove = () => {
    set(path, "");
    if (posterPath) set(posterPath, "");
    if (sizePath) set(sizePath, undefined);
    setSt({ pct: 0, busy: "", err: "", note: "" });
  };
  return (
    <div>
      {label && <span className={lab}>{label}</span>}
      <div className="flex gap-3">
        <div
          className={`relative h-28 w-24 shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-28 ${watermark ? "bg-navy" : "bg-sand"}`}
        >
          {src ? (
            video ? (
              <video
                src={src}
                poster={poster || undefined}
                controls
                preload="none"
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={src}
                alt=""
                loading="lazy"
                className={`h-full w-full ${watermark ? "object-contain p-1" : "object-cover"}`}
              />
            )
          ) : (
            <span className="grid h-full place-items-center text-[10px] text-ink/50">
              No file
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!!st.busy}
              className={`${btn} bg-ink text-ivory disabled:opacity-50`}
              onClick={() => fileRef.current?.click()}
            >
              {src
                ? "Replace"
                : allow === "image"
                  ? "Upload image"
                  : allow === "video"
                    ? "Upload video"
                    : "Upload image / video"}
            </button>
            {src && (
              <button
                type="button"
                disabled={!!st.busy}
                className={ghost}
                onClick={remove}
              >
                Remove
              </button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={onPick}
          />
          {hint && <p className="text-[11px] text-ink/50">{hint}</p>}
          {st.busy && (
            <div role="status">
              <p className="text-xs font-medium">
                {st.busy} {st.pct > 0 && `${st.pct}%`}
              </p>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/10">
                <div
                  className="h-full bg-gold-500 transition-[width]"
                  style={{ width: `${st.pct}%` }}
                />
              </div>
            </div>
          )}
          {st.err && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {st.err}
            </p>
          )}
          {st.note && (
            <p className="text-xs font-medium text-amber-800">{st.note}</p>
          )}
        </div>
      </div>

      {posterPath && video && (
        <div className="mt-3 flex gap-3 rounded-2xl bg-sand/60 p-3">
          <div className="h-16 w-12 shrink-0 overflow-hidden rounded-lg bg-sand">
            {poster ? (
              <img
                src={poster}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="grid h-full place-items-center text-[9px] text-ink/50">
                No poster
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-xs font-bold">Poster (cover image)</p>
            <label className="flex items-center gap-2 text-[11px]">
              <input
                type="checkbox"
                className="accent-[#B8934F]"
                checked={auto}
                onChange={(e) => setAuto(e.target.checked)}
              />
              Create it automatically from the video when I upload one
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!!st.busy}
                className={ghost}
                onClick={() => posterRef.current?.click()}
              >
                {poster ? "Replace poster" : "Upload my own poster"}
              </button>
              {poster && (
                <button
                  type="button"
                  className={ghost}
                  onClick={() => set(posterPath, "")}
                >
                  Remove
                </button>
              )}
            </div>
            <input
              ref={posterRef}
              type="file"
              accept={IMG_ACCEPT}
              className="hidden"
              onChange={onPoster}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ترتيب طبيعي بالاسم: Villa_2 قبل Villa_10 (زي ترتيب الملفات في الفولدر)
const byFileName = (a, b) =>
  a.name.localeCompare(b.name, undefined, {
    numeric: true,
    sensitivity: "base",
  });

// رفع كذا صورة/فيديو مرة واحدة، بالترتيب حسب اسم الملف. asString: بتتضاف كروابط بس (زي gallery)، وإلا كـ { src, alt }
export function MultiUpload({
  path,
  max = 100,
  altPrefix = "Photo",
  asString = false,
  allow = "image",
}) {
  const { get, upd, csrf, begin, end } = useEd();
  const [st, setSt] = useState({ done: 0, total: 0, err: "" });
  const ref = useRef(null);
  async function onPick(e) {
    const files = [...(e.target.files || [])]
      .filter(
        (f) =>
          f.type.startsWith("image/") ||
          (allow !== "image" && f.type.startsWith("video/")),
      )
      .sort(byFileName);
    e.target.value = "";
    const take = files.slice(0, Math.max(0, max - (get(path) || []).length));
    if (!take.length) return;
    begin();
    setSt({ done: 0, total: take.length, err: "" });
    try {
      for (const f of take) {
        const vid = f.type.startsWith("video/");
        if (vid && f.size / 1048576 > MEDIA.videoMaxMB)
          throw new Error(`${f.name} is larger than ${MEDIA.videoMaxMB}MB.`);
        const url = await uploadAsset(
          vid ? f : await compressImage(f, { maxW: 1600 }),
          vid ? "video" : "image",
          csrf,
        );
        upd(path, (a) => [
          ...(a || []),
          asString
            ? url
            : { src: url, alt: `${altPrefix} ${(a || []).length + 1}` },
        ]);
        setSt((s) => ({ ...s, done: s.done + 1 }));
      }
      setSt({ done: 0, total: 0, err: "" });
    } catch (err) {
      setSt({ done: 0, total: 0, err: err.message || "Upload failed." });
    } finally {
      end();
    }
  }
  return (
    <div className="rounded-2xl border-2 border-dashed border-gold-500/50 bg-white/50 p-4 text-center">
      <button
        type="button"
        disabled={st.total > 0}
        className={`${btn} bg-ink text-ivory disabled:opacity-50`}
        onClick={() => ref.current?.click()}
      >
        {st.total
          ? `Uploading ${st.done + 1}/${st.total}…`
          : allow === "image"
            ? "Upload several photos at once"
            : "Upload several photos / videos at once"}
      </button>
      <input
        ref={ref}
        type="file"
        multiple
        accept={allow === "image" ? IMG_ACCEPT : `${IMG_ACCEPT},${VID_ACCEPT}`}
        className="hidden"
        onChange={onPick}
      />
      <p className="mt-2 text-[11px] text-ink/50">
        Photos are uploaded in their original quality (JPG, PNG or WebP, up to
        30MB). Several files are added in the order of their file names
        (Villa_01, Villa_02…).
      </p>
      {st.err && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-700">
          {st.err}
        </p>
      )}
    </div>
  );
}
