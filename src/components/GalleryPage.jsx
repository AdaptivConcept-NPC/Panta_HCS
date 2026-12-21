import { useEffect, useMemo, useRef, useState } from "react";
import exclusionsConfig from "../assets/gallery/exclusions.json";

const galleryModules = import.meta.glob(
  "../assets/gallery/**/*.{png,jpg,jpeg,webp,gif,svg,avif,mp4,webm,mov,m4v,ogg}",
  { eager: true, import: "default" },
);

const VIDEO_EXT_RE = /\.(mp4|webm|mov|m4v|ogg)$/i;

const HERO_IMAGE =
  "https://images.pexels.com/photos/5452193/pexels-photo-5452193.jpeg?auto=compress&cs=tinysrgb&w=1600";

function normalizeSegment(value) {
  return String(value || "")
    .trim()
    .replace(/\\/g, "/")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();
}

function formatLabel(raw) {
  return raw
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function parseExclusions(config) {
  if (Array.isArray(config)) {
    const items = config.map(normalizeSegment).filter(Boolean);
    return { files: new Set(items), folders: new Set(items) };
  }
  const files = new Set(
    (config?.files || []).map(normalizeSegment).filter(Boolean),
  );
  const folders = new Set(
    (config?.folders || []).map(normalizeSegment).filter(Boolean),
  );
  return { files, folders };
}

function isFolderExcluded(folderPath, excludedFolders) {
  if (!folderPath || excludedFolders.size === 0) return false;
  const normalized = normalizeSegment(folderPath);
  if (excludedFolders.has(normalized)) return true;

  const parts = normalized.split("/");
  let current = "";
  for (const part of parts) {
    if (excludedFolders.has(part)) return true;
    current = current ? `${current}/${part}` : part;
    if (excludedFolders.has(current)) return true;
  }
  return false;
}

function loadGalleryItems() {
  const { files: excludedFiles, folders: excludedFolders } =
    parseExclusions(exclusionsConfig);

  const items = [];
  for (const [modulePath, src] of Object.entries(galleryModules)) {
    const marker = "/assets/gallery/";
    const idx = modulePath.toLowerCase().indexOf(marker);
    const relativePath =
      idx >= 0 ? modulePath.slice(idx + marker.length) : modulePath;
    const parts = relativePath.split("/").filter(Boolean);
    const fileName = parts[parts.length - 1] || "";
    const folderPath = parts.slice(0, -1).join("/");

    if (isFolderExcluded(folderPath, excludedFolders)) continue;
    const normFile = normalizeSegment(fileName);
    const normRelative = normalizeSegment(relativePath);
    if (excludedFiles.has(normFile) || excludedFiles.has(normRelative)) continue;

    items.push({
      id: relativePath,
      src,
      fileName,
      mediaType: VIDEO_EXT_RE.test(fileName) ? "video" : "image",
      title: formatLabel(fileName),
      folderKey: folderPath || "__root__",
      folderLabel: folderPath
        ? parts
            .slice(0, -1)
            .map((segment) => formatLabel(segment))
            .join(" / ")
        : "General",
    });
  }

  return items.sort((a, b) => a.id.localeCompare(b.id));
}

const PREVIEW_DURATION_MS = 3500;

function GalleryCard({ item, onOpen }) {
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const [isPreviewing, setIsPreviewing] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function startPreview() {
    if (item.mediaType !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    if (timerRef.current) window.clearTimeout(timerRef.current);
    video.muted = true;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
    setIsPreviewing(true);

    timerRef.current = window.setTimeout(() => {
      video.pause();
      setIsPreviewing(false);
    }, PREVIEW_DURATION_MS);
  }

  function stopPreview() {
    if (item.mediaType !== "video") return;
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    setIsPreviewing(false);
  }

  return (
    <button
      type="button"
      className={`gallery-card${isPreviewing ? " is-previewing" : ""}`}
      onClick={() => {
        stopPreview();
        onOpen(item.id);
      }}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      onFocus={startPreview}
      onBlur={stopPreview}
      aria-label={`View ${item.title} in lightbox`}
    >
      <div className="gallery-card__media">
        {item.mediaType === "video" ? (
          <>
            <video
              ref={videoRef}
              src={item.src}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <span className="gallery-card__badge">Video</span>
            <span className="gallery-card__play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
          </>
        ) : (
          <img src={item.src} alt={item.title} loading="lazy" />
        )}
        <span className="gallery-card__zoom" aria-hidden="true">
          {item.mediaType === "video" ? "Play" : "Expand"}
        </span>
      </div>
      <div className="gallery-card__meta">
        <strong>{item.title}</strong>
        <span>{item.folderLabel}</span>
      </div>
    </button>
  );
}

export default function GalleryPage({ active, BrandMotifs }) {
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const dialogRef = useRef(null);

  const items = useMemo(() => loadGalleryItems(), []);

  const groups = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      if (!map.has(item.folderKey)) {
        map.set(item.folderKey, {
          key: item.folderKey,
          label: item.folderLabel,
          items: [],
        });
      }
      map.get(item.folderKey).items.push(item);
    }
    return Array.from(map.values());
  }, [items]);

  const hasFolders = useMemo(
    () => groups.some((group) => group.key !== "__root__"),
    [groups],
  );

  const visibleGroups = useMemo(() => {
    if (selectedFolder === "all") return groups;
    return groups.filter((group) => group.key === selectedFolder);
  }, [groups, selectedFolder]);

  const flatVisibleItems = useMemo(
    () => visibleGroups.flatMap((group) => group.items),
    [visibleGroups],
  );

  const activeItem =
    lightboxIndex !== null ? flatVisibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % flatVisibleItems.length,
        );
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + flatVisibleItems.length) % flatVisibleItems.length,
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, flatVisibleItems.length]);

  function openItem(itemId) {
    const index = flatVisibleItems.findIndex((item) => item.id === itemId);
    if (index >= 0) setLightboxIndex(index);
  }

  return (
    <section className="page" id="page-gallery" hidden={!active}>
      <header
        className="page-hero page-hero--with-image"
        style={{ "--hero-image": `url("${HERO_IMAGE}")` }}
      >
        <BrandMotifs variant="gallery" />
        <div className="container">
          <p className="eyebrow">Gallery</p>
          <h1>Inside healthcare quality in practice.</h1>
          <p className="lead">
            A visual look at inspection readiness, clinical governance reviews,
            staff training sessions and compliant practice environments.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          {hasFolders && (
            <div className="gallery-filters" role="tablist" aria-label="Filter gallery by folder">
              <button
                type="button"
                role="tab"
                aria-selected={selectedFolder === "all"}
                className={`gallery-filter${selectedFolder === "all" ? " is-active" : ""}`}
                onClick={() => {
                  setSelectedFolder("all");
                  setLightboxIndex(null);
                }}
              >
                All ({items.length})
              </button>
              {groups.map((group) => (
                <button
                  key={group.key}
                  type="button"
                  role="tab"
                  aria-selected={selectedFolder === group.key}
                  className={`gallery-filter${selectedFolder === group.key ? " is-active" : ""}`}
                  onClick={() => {
                    setSelectedFolder(group.key);
                    setLightboxIndex(null);
                  }}
                >
                  {group.label} ({group.items.length})
                </button>
              ))}
            </div>
          )}

          {visibleGroups.length === 0 ? (
            <div className="gallery-empty">
              <h2>No images to display</h2>
              <p>
                Add images to <code>src/assets/gallery/</code> or review{" "}
                <code>src/assets/gallery/exclusions.json</code> to include
                hidden items.
              </p>
            </div>
          ) : (
            <div className="gallery-groups">
              {visibleGroups.map((group) => (
                <div className="gallery-group" key={group.key}>
                  {hasFolders && (
                    <div className="gallery-group__head">
                      <h2 className="h3">{group.label}</h2>
                      <span className="gallery-group__count">
                        {group.items.length}{" "}
                        {group.items.length === 1 ? "item" : "items"}
                      </span>
                    </div>
                  )}

                  <div className="gallery-grid">
                    {group.items.map((item) => (
                      <GalleryCard
                        key={item.id}
                        item={item}
                        onOpen={openItem}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label={activeItem ? activeItem.title : "Image lightbox"}
        onClose={() => setLightboxIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setLightboxIndex(null);
          }
        }}
      >
        {activeItem && (
          <div className="gallery-lightbox__frame">
            <button
              type="button"
              className="gallery-lightbox__close"
              aria-label="Close lightbox"
              onClick={() => setLightboxIndex(null)}
            >
              <svg className="icon" aria-hidden="true">
                <use href="#i-close" />
              </svg>
            </button>

            <div className="gallery-lightbox__stage">
              {flatVisibleItems.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox__nav gallery-lightbox__nav--prev"
                  aria-label="Previous image"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + flatVisibleItems.length) %
                        flatVisibleItems.length,
                    )
                  }
                >
                  ‹
                </button>
              )}

              {activeItem.mediaType === "video" ? (
                <video
                  key={activeItem.id}
                  src={activeItem.src}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="gallery-lightbox__video"
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="gallery-lightbox__img"
                />
              )}

              {flatVisibleItems.length > 1 && (
                <button
                  type="button"
                  className="gallery-lightbox__nav gallery-lightbox__nav--next"
                  aria-label="Next image"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex + 1) % flatVisibleItems.length,
                    )
                  }
                >
                  ›
                </button>
              )}
            </div>

            <div className="gallery-lightbox__caption">
              <div>
                <strong>{activeItem.title}</strong>
                <span>{activeItem.folderLabel}</span>
              </div>
              <span className="gallery-lightbox__counter">
                {lightboxIndex + 1} / {flatVisibleItems.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
