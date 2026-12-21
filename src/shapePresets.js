export const SHAPE_STUDIES = [
  {
    id: "dual-corner-acute",
    label: "Option 1 · Opposite-Corner Acute Triangles",
    title: "Sharp acute triangles framing opposite corners",
    description:
      "Moves away from a single right-hand clump: pointed acute triangles anchor the bottom-left, bottom-right, and top-right corners while leaving the photo's subject clear.",
    shapes: [
      {
        kind: "triangle-acute",
        tone: "teal",
        style: {
          right: "-6%",
          bottom: "-16%",
          width: "34%",
          height: "68%",
          transform: "rotate(-38deg)",
        },
      },
      {
        kind: "triangle-acute",
        tone: "gold-soft",
        style: {
          right: "6%",
          top: "-10%",
          width: "22%",
          height: "46%",
          transform: "rotate(22deg)",
        },
      },
      {
        kind: "triangle-bl",
        tone: "teal-soft",
        style: {
          left: "-4%",
          bottom: "-14%",
          width: "28%",
          height: "52%",
        },
      },
      {
        kind: "triangle-up",
        tone: "gold",
        style: {
          left: "10%",
          bottom: "-16%",
          width: "18%",
          height: "36%",
          transform: "rotate(14deg)",
        },
      },
    ],
  },
  {
    id: "rotated-diamonds",
    label: "Option 2 · Rotated Diamonds & Parallelograms",
    title: "45° rotated squares and angled parallelograms",
    description:
      "Uses rotated diamond/square planes and sheared parallelograms along the lower edge and upper-right corner for a clean architectural rhythm.",
    shapes: [
      {
        kind: "rect",
        tone: "teal-soft",
        style: {
          right: "-6%",
          bottom: "-26%",
          width: "22%",
          height: "62%",
          transform: "rotate(45deg)",
        },
      },
      {
        kind: "rect",
        tone: "gold",
        style: {
          right: "10%",
          bottom: "-22%",
          width: "16%",
          height: "48%",
          transform: "rotate(45deg)",
        },
      },
      {
        kind: "parallelogram",
        tone: "teal",
        style: {
          right: "-4%",
          top: "-14%",
          width: "30%",
          height: "34%",
          transform: "rotate(-10deg)",
        },
      },
      {
        kind: "rect",
        tone: "gold-soft",
        style: {
          left: "-5%",
          top: "-18%",
          width: "14%",
          height: "42%",
          transform: "rotate(45deg)",
        },
      },
    ],
  },
  {
    id: "horizontal-sweep",
    label: "Option 3 · Shallow-Angle Horizon Sweep",
    title: "Wide, low-angle rotated planes spanning the lower & upper edges",
    description:
      "Instead of steep vertical blocks, broad shallow-angled rectangles (7°–14°) sweep gently across the bottom and top-right perimeter.",
    shapes: [
      {
        kind: "rect",
        tone: "teal-deep",
        style: {
          left: "18%",
          bottom: "-28%",
          width: "68%",
          height: "42%",
          transform: "rotate(-7deg)",
        },
      },
      {
        kind: "rect",
        tone: "gold",
        style: {
          right: "-8%",
          bottom: "-22%",
          width: "48%",
          height: "30%",
          transform: "rotate(-13deg)",
        },
      },
      {
        kind: "rect",
        tone: "teal-soft",
        style: {
          right: "-10%",
          top: "-20%",
          width: "42%",
          height: "28%",
          transform: "rotate(11deg)",
        },
      },
      {
        kind: "triangle-up",
        tone: "gold-soft",
        style: {
          right: "18%",
          bottom: "-10%",
          width: "24%",
          height: "34%",
          transform: "rotate(-8deg)",
        },
      },
    ],
  },
  {
    id: "study-d-peripheral",
    label: "Option 4 · Study D Refined (Peripheral Framing)",
    title: "Study D's placement opened up with peripheral counter-balance",
    description:
      "Keeps Study D's corner energy, pulls the shapes outward past the edges so they frame rather than cover the photo, and adds a subtle left-corner echo.",
    shapes: [
      {
        kind: "triangle-br",
        tone: "teal-deep",
        style: {
          right: "-10%",
          bottom: "-18%",
          width: "38%",
          height: "74%",
        },
      },
      {
        kind: "rect",
        tone: "gold",
        style: {
          right: "-8%",
          top: "-22%",
          width: "18%",
          height: "76%",
          transform: "rotate(34deg)",
        },
      },
      {
        kind: "rect",
        tone: "teal-soft",
        style: {
          right: "8%",
          bottom: "-26%",
          width: "18%",
          height: "74%",
          transform: "rotate(-24deg)",
        },
      },
      {
        kind: "triangle-tr",
        tone: "gold-soft",
        style: {
          right: "14%",
          top: "-12%",
          width: "22%",
          height: "38%",
        },
      },
      {
        kind: "triangle-bl",
        tone: "teal-soft",
        style: {
          left: "-5%",
          bottom: "-14%",
          width: "18%",
          height: "38%",
        },
      },
    ],
  },
  {
    id: "faceted-crest",
    label: "Option 5 · Faceted Prism Cascade",
    title: "Alternating upward & downward triangles along the right & top",
    description:
      "Creates a light, crystalline cascade of alternating triangles pointing inward from the top and right edges with soft translucent gradients.",
    shapes: [
      {
        kind: "triangle-down",
        tone: "teal",
        style: {
          right: "12%",
          top: "-14%",
          width: "24%",
          height: "46%",
          transform: "rotate(8deg)",
        },
      },
      {
        kind: "triangle-up",
        tone: "gold-soft",
        style: {
          right: "2%",
          top: "4%",
          width: "22%",
          height: "44%",
          transform: "rotate(-16deg)",
        },
      },
      {
        kind: "triangle-down",
        tone: "teal-soft",
        style: {
          right: "-6%",
          bottom: "8%",
          width: "26%",
          height: "48%",
          transform: "rotate(22deg)",
        },
      },
      {
        kind: "triangle-up",
        tone: "gold",
        style: {
          right: "8%",
          bottom: "-16%",
          width: "28%",
          height: "48%",
          transform: "rotate(-6deg)",
        },
      },
      {
        kind: "triangle-br",
        tone: "teal-deep",
        style: {
          right: "-8%",
          bottom: "-16%",
          width: "24%",
          height: "48%",
        },
      },
    ],
  },
];

export const HERO_VARIANT_PRESET = {
  home: "study-d-peripheral",
  about: "dual-corner-acute",
  services: "rotated-diamonds",
  approach: "horizontal-sweep",
  why: "faceted-crest",
  contact: "rotated-diamonds",
  survey: "horizontal-sweep",
  training: "faceted-crest",
  cpd: "dual-corner-acute",
  gallery: "study-d-peripheral",
};
