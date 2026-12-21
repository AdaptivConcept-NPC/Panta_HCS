import { useState } from "react";
import { SHAPE_STUDIES } from "../shapePresets.js";

const SAMPLE_HERO_IMAGE =
  "https://images.pexels.com/photos/7108319/pexels-photo-7108319.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default function ShapesTestPage({ active }) {
  const [allowBleed, setAllowBleed] = useState(true);
  const [surface, setSurface] = useState("dark");

  return (
    <section className="page" id="page-shapes-test" hidden={!active}>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">Design Test Lab</p>
          <h1>Vector shape studies.</h1>
          <p className="lead">
            Exploring triangles and diagonally rotated rectangles with
            reduced-opacity gradient fills that overlap and extend past the
            container — replacing the previous rod shapes.
          </p>

          <div className="shapes-controls" role="group" aria-label="Preview controls">
            <div className="shapes-controls__group">
              <span className="shapes-controls__label">Surface:</span>
              {["dark", "light", "teal"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`gallery-filter${surface === mode ? " is-active" : ""}`}
                  onClick={() => setSurface(mode)}
                >
                  {mode === "dark"
                    ? "Charcoal (#1F2326)"
                    : mode === "light"
                      ? "Light Ash"
                      : "Brand Teal"}
                </button>
              ))}
            </div>

            <div className="shapes-controls__group">
              <span className="shapes-controls__label">Container:</span>
              <button
                type="button"
                className={`gallery-filter${allowBleed ? " is-active" : ""}`}
                onClick={() => setAllowBleed(true)}
              >
                Extend past container (overflow: visible)
              </button>
              <button
                type="button"
                className={`gallery-filter${!allowBleed ? " is-active" : ""}`}
                onClick={() => setAllowBleed(false)}
              >
                Clip at container (overflow: hidden)
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container shapes-studies">
          {SHAPE_STUDIES.map((study) => (
            <article className="shapes-study" key={study.id}>
              <div className="shapes-study__meta">
                <p className="eyebrow">{study.label}</p>
                <h2 className="h3">{study.title}</h2>
                <p>{study.description}</p>
              </div>

              <div
                className={`shapes-stage shapes-stage--${surface}${allowBleed ? " is-bleed" : ""}`}
                style={{ "--hero-image": `url("${SAMPLE_HERO_IMAGE}")` }}
              >
                <div className="shapes-stage__bg" aria-hidden="true" />
                <div className="shapes-stage__vectors" aria-hidden="true">
                  {study.shapes.map((shape, idx) => (
                    <span
                      key={`${study.id}-${idx}`}
                      className={`shape-item shape-item--${shape.kind} shape-tone--${shape.tone}`}
                      style={shape.style}
                    />
                  ))}
                </div>
                <div className="shapes-stage__content">
                  <p className="eyebrow">
                    Healthcare compliance advisory · South Africa
                  </p>
                  <h3>
                    Health quality standards should be{" "}
                    <span className="accent">non-negotiable.</span>
                  </h3>
                  <p>
                    Left-to-right colour-to-transparent falloff keeps the message
                    crisp on the left while the clinical team and geometric
                    planes frame the right.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
