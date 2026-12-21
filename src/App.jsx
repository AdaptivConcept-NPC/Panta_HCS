import { useCallback, useEffect, useRef, useState } from "react";
import pantaLogo from "../mockup/panta_logo.svg";
import GalleryPage from "./components/GalleryPage.jsx";
import ShapesTestPage from "./components/ShapesTestPage.jsx";
import { HERO_VARIANT_PRESET, SHAPE_STUDIES } from "./shapePresets.js";

const routes = {
  "/": {
    page: "page-home",
    title:
      "Healthcare Service Compliance & Inspection Readiness — Panta Healthcare & Quality Solutions",
    description:
      "Panta helps South African healthcare practices and providers become inspection-ready and sustain quality care through practical compliance, training and quality improvement.",
  },
  "/about": {
    page: "page-about",
    title: "About Panta Healthcare & Quality Solutions — Healthcare Service Compliance Advisory",
    description:
      "Established in 2022 in Johannesburg, Panta brings 30+ years of healthcare quality leadership to practices that need practical compliance support.",
  },
  "/services": {
    page: "page-services",
    title: "Compliance Packages & Specialist Services — Panta Healthcare",
    description:
      "Compare three compliance tiers plus risk assessment, staff training, quality improvement and occupational health support.",
  },
  "/approach": {
    page: "page-approach",
    title: "Our Six-Phase Compliance Approach — Panta Healthcare & Quality Solutions",
    description:
      "From discovery to verified readiness: how Panta builds compliance systems that survive inspection and daily practice.",
  },
  "/why-panta": {
    page: "page-why",
    title: "Why Choose Panta — Practical, Honest Healthcare Service Compliance",
    description:
      "Operator experience, practice-specific systems and hands-on implementation. See why healthcare practices keep Panta on call.",
  },
  "/contact": {
    page: "page-contact",
    title: "Contact & Book a Consultation — Panta Healthcare & Quality Solutions",
    description:
      "Book a 30-minute readiness consultation with Panta. Call 082 782 4413 or email pantahealthcaresolutions@gmail.com.",
  },
  "/survey": {
    page: "page-survey",
    title: "Service Feedback — Panta Healthcare & Quality Solutions",
    description:
      "Share feedback about your Panta Healthcare & Quality Solutions service experience and help us sustain quality healthcare.",
  },
  "/training": {
    page: "page-training",
    title: "QCTO Training Programmes — Panta Healthcare & Quality Solutions",
    description:
      "Explore Panta's health and safety assistance, occupational health and safety officer, and home-based care training programmes.",
  },
  "/continuing-development": {
    page: "page-continuing-development",
    title: "Continuing Development & CPD — Panta Healthcare & Quality Solutions",
    description:
      "Discover practical continuing professional development ideas for healthcare teams, with guidance to check current HPCSA requirements.",
  },
  "/privacy": {
    page: "page-privacy",
    title: "Privacy Policy & POPIA — Panta Healthcare & Quality Solutions",
    description:
      "How Panta Healthcare & Quality Solutions collects, uses, shares and protects personal information, and the rights you have under POPIA.",
  },
  "/terms": {
    page: "page-terms",
    title: "Terms of Use — Panta Healthcare & Quality Solutions",
    description:
      "The terms governing use of the Panta Healthcare & Quality Solutions website, including acceptable use, intellectual property and external links.",
  },
  "/paia": {
    page: "page-paia",
    title: "PAIA & POPIA — Access to Information — Panta Healthcare & Quality Solutions",
    description:
      "Panta's commitment to the Promotion of Access to Information Act (PAIA) and the Protection of Personal Information Act (POPIA), and how to request access to records.",
  },
  "/disclaimer": {
    page: "page-disclaimer",
    title: "Disclaimer — Panta Healthcare & Quality Solutions",
    description:
      "Panta provides advisory, training and quality improvement support. Inspection, accreditation and certification outcomes are not guaranteed and remain with the relevant authority.",
  },
  "/gallery": {
    page: "page-gallery",
    title: "Gallery — Panta Healthcare & Quality Solutions",
    description:
      "Explore photos of healthcare inspection readiness, clinical governance reviews, staff training and compliant practice environments.",
  },
  "/shapes-test": {
    page: "page-shapes-test",
    title: "Vector Shapes Test Lab — Panta Healthcare & Quality Solutions",
    description:
      "Design test page for exploring triangles and diagonally rotated rectangle vector shapes.",
  },
};

const contactInterests = {
  tier1: "Tier 1 — Basic Readiness",
  tier2: "Tier 2 — Standard Compliance & Implementation",
  tier3: "Tier 3 — Comprehensive Certification Readiness",
  riskAssessment: "Risk Assessment",
  staffTraining: "Staff Training & Development",
  qualityImprovement: "Quality Improvement Planning",
  occupationalHealth: "Occupational Health add-on",
  unspecified: "Other",
};

const serviceTiers = {
  "1": {
    name: "Basic Readiness",
    intro: "A clear baseline and a prioritised plan for what to address first.",
    inclusions: [
      "Baseline compliance assessment",
      "Readiness gap analysis",
      "Prioritised compliance gap report",
    ],
  },
  "2": {
    name: "Standard Compliance & Implementation",
    intro: "Practical implementation support to help close priority gaps.",
    inclusions: [
      "Everything in Tier 1",
      "Priority SOPs for your workflow",
      "Policy alignment and IPC support",
      "Implementation and document-control support",
      "Staff orientation",
    ],
  },
  "3": {
    name: "Comprehensive Inspection Readiness",
    intro: "A full readiness programme, with systems tested before inspection.",
    inclusions: [
      "Baseline assessment and prioritised gap report",
      "Full policy and SOP framework",
      "Implementation and document-control support",
      "IPC and patient safety support",
      "Mock inspection and findings",
      "Readiness verification and action plan",
      "Post-inspection close-out support",
    ],
  },
};

function TierDialog({ tier, onClose }) {
  const dialog = useRef(null);
  const details = serviceTiers[tier];

  useEffect(() => {
    if (!details) return;
    dialog.current?.showModal();
  }, [details]);

  if (!details) return null;

  return (
    <dialog
      className="tier-dialog"
      ref={dialog}
      aria-labelledby="tier-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="tier-dialog__content">
        <button
          className="tier-dialog__close"
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Close tier details"
        >
          <svg className="icon" aria-hidden="true"><use href="#i-close" /></svg>
        </button>
        <p className="eyebrow">Tier {tier}</p>
        <h2 id="tier-dialog-title">{details.name}</h2>
        <p className="lead">{details.intro}</p>
        <h3>Included support</h3>
        <ul className="checklist">
          {details.inclusions.map((inclusion) => (
            <li key={inclusion}>
              <svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>
              {inclusion}
            </li>
          ))}
        </ul>
        <p className="tier-dialog__note">
          Final scope and fees are confirmed case by case after we understand
          your practice and its needs.
        </p>
        <a
          className="btn btn--primary"
          href="#/contact"
          data-goto="enquiry"
          data-interest={contactInterests[`tier${tier}`]}
        >
          Discuss this tier
          <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
        </a>
      </div>
    </dialog>
  );
}

function pathFromHash() {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return "/";
  return (hash.startsWith("/") ? hash : `/${hash}`).replace(/\/+$/, "") || "/";
}

let cardHighlightTimer;

function scrollToTarget(id) {
  const element = document.getElementById(id);
  if (!element) return;

  element.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
    block: "start",
  });

  // Specialist cards are the focus target so the landing card highlights
  // (see .spec-card:focus); fall back to the first heading/control otherwise.
  const card = element.classList.contains("spec-card")
    ? element
    : element.querySelector(".spec-card");
  const focusable = card ?? element.querySelector("h1, h2, h3, input, button, a");
  if (!focusable) return;
  if (
    !focusable.hasAttribute("tabindex") &&
    !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(focusable.tagName)
  ) {
    focusable.setAttribute("tabindex", "-1");
  }
  window.setTimeout(() => {
    if (focusable.classList.contains("spec-card")) {
      document
        .querySelectorAll(".spec-card.is-targeted")
        .forEach((card) => card.classList.remove("is-targeted"));
      window.clearTimeout(cardHighlightTimer);
      focusable.classList.add("is-targeted");
      cardHighlightTimer = window.setTimeout(
        () => focusable.classList.remove("is-targeted"),
        3000,
      );
    }
    focusable.focus({ preventScroll: true });
  }, 450);
}

function BrandMotifs({ variant }) {
  const presetId = HERO_VARIANT_PRESET[variant] ?? SHAPE_STUDIES[0].id;
  const preset =
    SHAPE_STUDIES.find((study) => study.id === presetId) ?? SHAPE_STUDIES[0];

  return (
    <div className={`brand-motifs brand-motifs--${variant}`} aria-hidden="true">
      {preset.shapes.map((shape, index) => (
        <span
          key={`${preset.id}-${index}`}
          className={`shape-item shape-item--${shape.kind} shape-tone--${shape.tone}`}
          style={shape.style}
        />
      ))}
    </div>
  );
}

function LegalRelated({ current }) {
  const legalPages = [
    {
      key: "privacy",
      href: "#/privacy",
      label: "Privacy policy",
      text: "How we handle personal information",
    },
    {
      key: "terms",
      href: "#/terms",
      label: "Terms of use",
      text: "The terms that govern use of this website",
    },
    {
      key: "paia",
      href: "#/paia",
      label: "PAIA & POPIA",
      text: "Access to information and information protection commitments",
    },
    {
      key: "disclaimer",
      href: "#/disclaimer",
      label: "Disclaimer",
      text: "What our advisory and training services do — and do not — guarantee",
    },
  ];
  const related = legalPages.filter((page) => page.key !== current);

  return (
    <nav className="legal-related" aria-label="Other legal pages">
      <h2>Other legal pages</h2>
      <ul className="resource-links">
        {related.map((page) => (
          <li key={page.key}>
            <a href={page.href}>
              <span>
                <strong>{page.label}</strong>
                <span className="legal-related__text">{page.text}</span>
              </span>
              <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function LegalPage({ id, active, legalKey, eyebrow, title, lead, children }) {
  return (
    <section className="page" id={id} hidden={!active}>
      <header className="page-hero">
        <div className="container">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </header>
      <section className="section">
        <div className="container container--narrow">
          <div className="legal-prose">
            <p className="legal-updated">Last updated: 10 December 2026</p>
            {children}
          </div>
          <LegalRelated current={legalKey} />
        </div>
      </section>
    </section>
  );
}

function PrivacyPage({ active }) {
  return (
    <LegalPage
      id="page-privacy"
      legalKey="privacy"
      active={active}
      eyebrow="Legal · Privacy"
      title={<>Your information, <span className="accent">handled plainly.</span></>}
      lead="This policy explains what personal information Panta Healthcare & Quality Solutions collects through this website and our enquiries, why we use it, and the choices and rights you have under the Protection of Personal Information Act (POPIA)."
    >
      <h2>Who is responsible for your information</h2>
      <p>
        Panta Healthcare & Quality Solutions (&ldquo;Panta&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;) is a South African healthcare
        quality and compliance advisory practice based at 55 Marguerite Crescent, Naturena,
        Johannesburg, Gauteng. You can contact us about privacy matters on{" "}
        <a href="tel:+27827824413">082 782 4413</a>, on{" "}
        <a href="tel:+27636859226">063 685 9226</a>, or by email at{" "}
        <a href="mailto:pantahealthcaresolutions@gmail.com">pantahealthcaresolutions@gmail.com</a>.
      </p>

      <h2>What we collect</h2>
      <p>Depending on how you interact with us, we may collect:</p>
      <ul>
        <li>
          <strong>Contact details you give us</strong> — your name, practice or organisation,
          email address and phone number when you enquire, book a consultation, contact us by
          phone or email, or start an engagement.
        </li>
        <li>
          <strong>Information about your enquiry or engagement</strong> — the service you are
          interested in, your practice context, preferred dates or requirements, and the
          correspondence between us.
        </li>
        <li>
          <strong>Training and engagement records</strong> — for example attendance lists,
          training assessments, plans and reports that a practice shares with us, or that we
          agree to create with the practice, for the work itself.
        </li>
        <li>
          <strong>Limited technical information</strong> — information needed to deliver and
          secure this website, such as the type of device or browser used and pages visited,
          which may be processed by our hosting and security providers.
        </li>
      </ul>
      <div className="note-card">
        <strong>Please do not send patient-identifiable information through this website.</strong>
        Do not include patient names or other identifiable health information in enquiry forms
        or unsolicited email. We only need enough information to respond to your enquiry. If a
        specific engagement genuinely requires particular records, we will agree a secure way to
        handle them first.
      </div>

      <h2>Why we use it</h2>
      <ul>
        <li>To respond to enquiries and arrange consultations.</li>
        <li>To scope, provide and administer our advisory, implementation, training and quality improvement services.</li>
        <li>To prepare proposals, agreements, invoices and related administration.</li>
        <li>To keep records required by law, and to protect our rights and the security of this website.</li>
        <li>To understand how the website is used and improve it.</li>
      </ul>

      <h2>Lawful basis for processing</h2>
      <p>
        Where POPIA requires a lawful basis, we rely on one or more of the following: your
        consent (for example, the consent checkbox on the enquiry form, which you may withdraw);
        steps taken at your request before an agreement, or performance of an agreement with
        you or your practice; a legal obligation; or our legitimate interests, balanced against
        your rights and freedoms.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We share personal information only where necessary for the purposes above — for
        example with service providers who help us operate this website and our communications,
        professional advisers where needed, or a regulator, court or authority where the law
        requires or permits it. Where a practice provides staff details for training or an
        engagement, we use them for that agreed work.{" "}
        <strong>We do not sell your personal information.</strong>
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        This website does not currently use advertising or analytics cookies. Limited technical
        processing may occur to deliver and secure the site and to load its fonts and content.
        If non-essential tracking is ever introduced, we will update this policy and, where the
        law requires it, ask for your permission first. Links to third-party websites are
        provided for convenience; those websites have their own privacy policies.
      </p>

      <h2>How long we keep it, and security</h2>
      <p>
        We keep personal information only for as long as we need it for the purposes described
        above or to meet legal obligations, after which it is deleted or archived securely. We
        use reasonable technical and organisational safeguards and limit access to people who
        need it for the work. No method of internet transmission or storage is completely
        secure, so we cannot promise absolute security.
      </p>

      <h2>Your rights under POPIA</h2>
      <p>
        Subject to POPIA, you may request access to your personal information, ask us to correct
        or delete it, object to particular processing, or withdraw consent where we rely on
        consent. To exercise a right, contact us using the details above. We may need to verify
        your identity, and we will respond within the period POPIA requires. Requests for access
        to records more generally are explained on our{" "}
        <a href="#/paia">PAIA and POPIA</a> page.
      </p>

      <h2>Complaints</h2>
      <p>
        Please contact us first if you have a concern about how we handle personal information,
        and we will try to resolve it. If the matter remains unresolved, you may complain to the
        Information Regulator (South Africa).
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The version on this page is the current
        one, and the &ldquo;last updated&rdquo; date above shows when it last changed.
      </p>
    </LegalPage>
  );
}

function TermsPage({ active }) {
  return (
    <LegalPage
      id="page-terms"
      legalKey="terms"
      active={active}
      eyebrow="Legal · Terms"
      title={<>Terms of <span className="accent">use.</span></>}
      lead="The rules for using this website. If we agree to provide services to your practice, the proposal or written agreement for that engagement governs the work and prevails over these website terms to the extent of any conflict."
    >
      <h2>Acceptance</h2>
      <p>
        By using this website you accept these terms. If you do not agree with them, please do
        not use the website.
      </p>

      <h2>About this website</h2>
      <p>
        This website describes Panta&rsquo;s advisory, implementation support, training and
        quality improvement services in general terms. The information on it is not an offer to
        provide a service, and using the website or sending an enquiry does not by itself create
        a client relationship. Any engagement is subject to scoping and confirmation, and fees
        are confirmed case by case.
      </p>

      <h2>Accuracy and changes</h2>
      <p>
        We aim to keep website information accurate and current, but healthcare law, standards
        and guidance change, and information may become out of date. Please check the official
        source or relevant authority before acting on website information. We may change,
        suspend or remove any part of this website at any time without notice.
      </p>

      <h2>No professional reliance</h2>
      <p>
        Website content is general information only. It is not legal, clinical or regulatory
        advice for your specific practice or situation, and it does not replace professional
        judgement, the applicable standards, or guidance from the relevant authority. Your
        practice remains responsible for its own decisions and implementation. Please also read
        our <a href="#/disclaimer">disclaimer</a>.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The content, design and logo on this website belong to Panta or its licensors. You may
        view and print pages for your own personal or internal evaluation. You may not copy,
        reproduce, distribute, modify or frame website content, or use the Panta logo, without
        our prior written permission. Other names and marks belong to their respective owners.
      </p>

      <h2>Acceptable use</h2>
      <p>When using this website, you must not:</p>
      <ul>
        <li>use it unlawfully, fraudulently or in a misleading way, or impersonate another person or organisation;</li>
        <li>attempt to disrupt the website&rsquo;s operation or security, or gain unauthorised access to it or to our systems;</li>
        <li>submit false information, or information you are not entitled to share; or</li>
        <li>include patient names or other identifiable health information in enquiry forms or unsolicited email.</li>
      </ul>

      <h2>External links</h2>
      <p>
        This website links to third-party websites, including government and professional-body
        sites, for convenience. A link is not an endorsement. We do not control those websites
        and are not responsible for their content, terms or privacy practices. Use them at your
        own risk and subject to their terms.
      </p>

      <h2>Privacy</h2>
      <p>
        Your use of this website is also subject to our{" "}
        <a href="#/privacy">privacy policy</a> and our{" "}
        <a href="#/paia">PAIA and POPIA</a> commitments, which explain how we handle personal
        information.
      </p>

      <h2>Liability</h2>
      <p>
        This website is provided &ldquo;as is&rdquo;, to the extent permitted by South African
        law. Subject to that law, Panta is not liable for indirect or consequential loss arising
        from use of, or inability to use, this website, or from reliance on its general
        information. Nothing in these terms limits liability that cannot lawfully be limited,
        or affects rights you may have under applicable law.
      </p>

      <h2>Governing law and contact</h2>
      <p>
        These terms are governed by the laws of South Africa. Questions about them can be sent
        to <a href="mailto:pantahealthcaresolutions@gmail.com">pantahealthcaresolutions@gmail.com</a>{" "}
        or addressed to Panta Healthcare & Quality Solutions, 55 Marguerite Crescent, Naturena,
        Johannesburg, Gauteng, South Africa.
      </p>
    </LegalPage>
  );
}

function PaiaPage({ active }) {
  return (
    <LegalPage
      id="page-paia"
      legalKey="paia"
      active={active}
      eyebrow="Legal · PAIA & POPIA"
      title={<>Open about records. <span className="accent">Careful with information.</span></>}
      lead="Panta Healthcare & Quality Solutions is committed to the Promotion of Access to Information Act 2 of 2000 (PAIA) and the Protection of Personal Information Act 4 of 2013 (POPIA): making information accessible to people who are entitled to it, and protecting personal information entrusted to us."
    >
      <h2>Our commitment</h2>
      <p>
        Healthcare practices work with sensitive records and real deadlines. The work we do
        involves registers, policies, training records and correspondence — information that
        must be accessible to the right people, and protected from everyone else. We support
        PAIA&rsquo;s purpose of giving effect to the constitutional right of access to
        information, and we process personal information in line with POPIA. You can read both
        Acts on the South African government website:
      </p>
      <div className="cta-actions">
        <a
          className="btn btn--primary"
          href="https://www.gov.za/documents/promotion-access-information-act"
          target="_blank"
          rel="noreferrer"
          aria-label="Read the Promotion of Access to Information Act on gov.za (opens in a new tab)"
        >
          Read PAIA on gov.za
          <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
        </a>
        <a
          className="btn btn--secondary"
          href="https://www.gov.za/documents/protection-personal-information-act"
          target="_blank"
          rel="noreferrer"
          aria-label="Read the Protection of Personal Information Act on gov.za (opens in a new tab)"
        >
          Read POPIA on gov.za
          <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
        </a>
      </div>

      <h2>How we put POPIA into practice</h2>
      <ul>
        <li>
          <strong>Accountability and openness</strong> — we are responsible for the personal
          information we process, and we explain that processing in our{" "}
          <a href="#/privacy">privacy policy</a>.
        </li>
        <li>
          <strong>Lawful, minimal and purpose-specific</strong> — we collect only the personal
          information needed for an enquiry, engagement or training activity, and use it for
          that stated purpose.
        </li>
        <li>
          <strong>Quality and security safeguards</strong> — we take reasonable steps to keep
          information accurate, limit access to those who need it, keep it confidential, and
          use reputable service providers.
        </li>
        <li>
          <strong>Your participation</strong> — individuals may request access to, correction
          of, or deletion of their personal information, and may object to particular
          processing, subject to POPIA.
        </li>
        <li>
          <strong>Confidentiality in practice engagements</strong> — we do not ask for
          patient-identifiable information through this website or unsolicited email. Where an
          engagement legitimately requires particular records, we agree what is needed and how
          it will be handled securely before work starts.
        </li>
      </ul>
      <p>
        When a practice engages us, the practice remains responsible for its own patient
        records and clinical decisions. Panta handles any information shared with us for the
        agreed work in confidence, only for that work, and subject to the legal and
        professional duties that apply to it.
      </p>

      <h2>Requesting access to records under PAIA</h2>
      <p>
        You may request access to a record held by Panta where PAIA entitles you to it. To help
        us respond, please:
      </p>
      <ul>
        <li>
          put your request in writing (email or post, to the contact details below) and describe
          the record you are requesting as clearly as you can, including the right you rely on
          where PAIA requires one;
        </li>
        <li>
          give us your contact details, and be prepared to verify your identity — or your
          authority to act for someone else — where that is reasonably required; and
        </li>
        <li>
          expect us to respond within the period PAIA requires. If access is granted, we will
          provide the record in a reasonable manner, subject to PAIA. If it is refused, we will
          give reasons as PAIA requires and explain the review or complaint options available.
        </li>
      </ul>
      <p>
        Our PAIA manual is available from Panta on request, where PAIA requires it to be made
        available. Tell us what you need and we will point you to the current version.
      </p>

      <h2>Questions or complaints</h2>
      <p>
        Please raise PAIA or POPIA questions with us first, using the contact details below, and
        we will try to resolve the matter. If it remains unresolved and you are entitled to do
        so under PAIA or POPIA, you may complain to the Information Regulator (South Africa).
      </p>

      <h2>Contact us about PAIA or POPIA</h2>
      <p>
        Panta Healthcare & Quality Solutions, 55 Marguerite Crescent, Naturena, Johannesburg, Gauteng,
        South Africa · <a href="tel:+27827824413">082 782 4413</a> ·{" "}
        <a href="mailto:pantahealthcaresolutions@gmail.com">pantahealthcaresolutions@gmail.com</a>
      </p>
    </LegalPage>
  );
}

function DisclaimerPage({ active }) {
  return (
    <LegalPage
      id="page-disclaimer"
      legalKey="disclaimer"
      active={active}
      eyebrow="Legal · Disclaimer"
      title={<>Advice and support, <span className="accent">not a guarantee.</span></>}
      lead="Panta provides advisory, implementation, training and quality improvement support. This page explains the limits of that support, and of the information on this website, before you rely on either."
    >
      <h2>What Panta does — and does not do</h2>
      <p>
        Panta Healthcare & Quality Solutions provides advisory and implementation support, training and
        quality improvement services to healthcare practices and providers.{" "}
        <strong>We are not a regulatory body, and we do not issue certification or
        accreditation.</strong> We do not make inspection, registration, accreditation,
        certification or continuing professional development recognition decisions. Those
        decisions rest with the relevant authority or body.
      </p>

      <h2>No guaranteed outcomes</h2>
      <div className="note-card note-card--gold">
        <strong>We never guarantee inspection, accreditation or certification success.</strong>
        Our work can help a practice understand where it stands, prioritise the gaps that matter
        and build practical systems — but the outcome of any inspection, assessment or
        application depends on the practice&rsquo;s implementation, evidence, staffing and
        corrective action, and on the assessment of the relevant authority.
      </div>
      <p>
        For the same reason, no engagement guarantees registration, a particular inspection
        result, accreditation or certification, eligibility for any programme, or approval of a
        specific training activity or CPD points. Standards, requirements and guidance also
        change over time, and outcomes are assessed against the requirements that apply at the
        time.
      </p>

      <h2>General information only</h2>
      <p>
        The content of this website is general information about healthcare quality, compliance
        and training in South Africa. It is updated periodically, but it is not legal, clinical
        or regulatory advice for your specific practice or situation, and it may not reflect the
        latest law, standard or guidance. For a decision that matters, check the official source
        or speak to the relevant authority or a suitably qualified adviser.
      </p>

      <h2>Responsibility remains with the practice</h2>
      <p>
        Practice owners, providers and managers remain responsible for patient care, clinical
        decisions, staffing and competence, resources, and for adopting, implementing and
        maintaining the systems they put in place. Recommendations and training only have
        lasting effect when a practice owns and sustains them — which is why our work is built
        around skills transfer, not dependency.
      </p>

      <h2>Scope and fees</h2>
      <p>
        Service descriptions on this website are summaries. The final scope, timeline and fees
        of any engagement are confirmed case by case in a proposal or written agreement, and
        those documents govern the work. See our <a href="#/terms">terms of use</a> for the
        terms that govern use of this website.
      </p>

      <h2>External information and links</h2>
      <p>
        Links to government, regulator and other third-party websites are provided for
        convenience and are not endorsements. We are not responsible for third-party content.
        Where a summary on this website differs from an official source, the official source
        prevails.
      </p>

      <h2>Accuracy</h2>
      <p>
        We aim to keep this website accurate, but we do not warrant that its content is complete
        or always current, to the extent permitted by South African law. If you spot an error,
        please tell us at{" "}
        <a href="mailto:pantahealthcaresolutions@gmail.com">pantahealthcaresolutions@gmail.com</a>{" "}
        and we will correct it.
      </p>
    </LegalPage>
  );
}

export default function App() {
  const initialPath = pathFromHash();
  const [route, setRoute] = useState(routes[initialPath] ? initialPath : "/");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(window.scrollY > 8);
  const [headerCtaIsCall, setHeaderCtaIsCall] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState("");
  const [formErrors, setFormErrors] = useState({});
  const [activeTier, setActiveTier] = useState(null);
  const [surveyEmail, setSurveyEmail] = useState("");
  const pendingTarget = useRef(null);
  const previousRoute = useRef(null);
  const menuButton = useRef(null);
  const mobileNav = useRef(null);
  const main = useRef(null);
  const successMessage = useRef(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeaderCtaIsCall((isCall) => !isCall);
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButton.current?.focus());
  }, []);

  useEffect(() => {
    if (!routes[pathFromHash()] && pathFromHash() !== "/") {
      window.history.replaceState(null, "", "#/");
    }

    const handleHashChange = () => {
      const path = pathFromHash();
      if (!routes[path]) {
        window.history.replaceState(null, "", "#/");
        setRoute("/");
        return;
      }
      setRoute(path);
    };
    const handleScroll = () => setScrolled(window.scrollY > 8);

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const routeDetails = routes[route];
    document.title = routeDetails.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", routeDetails.description);
    document.body.classList.toggle("home", route === "/");
    document.body.classList.toggle("nav-open", menuOpen);
    document.body.dataset.route = route;

    if (pendingTarget.current) {
      const target = pendingTarget.current;
      pendingTarget.current = null;
      requestAnimationFrame(() => scrollToTarget(target));
    } else if (previousRoute.current !== null && previousRoute.current !== route) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    previousRoute.current = route;
  }, [menuOpen, route]);

  useEffect(() => {
    const activePage = main.current?.querySelector(".page:not([hidden])");
    const motifs = activePage?.querySelectorAll("[data-parallax]");
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (!motifs?.length) return undefined;

    let frame = 0;
    const updateMotifs = () => {
      frame = 0;
      if (motionPreference.matches) {
        motifs.forEach((motif) =>
          motif.style.removeProperty("--parallax-offset"),
        );
        return;
      }
      motifs.forEach((motif) => {
        const bounds = motif.getBoundingClientRect();
        const distance = window.innerHeight / 2 - (bounds.top + bounds.height / 2);
        const speed = Number(motif.dataset.parallax) || 0;
        const offset = Math.max(-12, Math.min(12, distance * 0.025 * speed));
        motif.style.setProperty("--parallax-offset", `${offset}px`);
      });
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateMotifs);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    motionPreference.addEventListener("change", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionPreference.removeEventListener("change", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      motifs.forEach((motif) => motif.style.removeProperty("--parallax-offset"));
    };
  }, [route]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const first = mobileNav.current?.querySelector("a, button");
    first?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      const items = mobileNav.current?.querySelectorAll(
        "a[href], button:not([disabled]), summary",
      );
      if (!items?.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeMenu, menuOpen]);

  useEffect(() => {
    const activePage = main.current?.querySelector(".page:not([hidden])");
    if (
      !activePage ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.body.classList.remove("motion-ready");
      return undefined;
    }

    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );
    const targets = activePage.querySelectorAll(
      ".hero-content, .page-hero > .container, .cta-band > .container, .section-head, .proof .stat, .tier-card, .phase, .reason, .service-detail, .focus-card, .spec-card, .principle, .steps li, .quote-panel blockquote",
    );
    targets.forEach((target) => {
      target.classList.add("reveal");
      target.classList.remove("is-visible");
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, [route]);

  const handleClick = (event) => {
    const element = event.target instanceof Element ? event.target : null;
    if (!element) return;

    const interestLink = element.closest("[data-interest]");
    if (interestLink) {
      const interest = interestLink.getAttribute("data-interest");
      if (interest) {
        setSelectedInterest(interest);
      } else {
        // An empty data-interest marks the Services page consultation link:
        // keep any specialist interest carried in from the navigation links,
        // and fall back to "Other" when there is none.
        setSelectedInterest((current) => current || contactInterests.unspecified);
      }
    } else if (element.closest('a[href="#/contact"]')) {
      setSelectedInterest(contactInterests.unspecified);
    }

    const goto = element.closest("[data-goto]");
    const tierLink = element.closest("[data-tier]");
    if (tierLink) {
      event.preventDefault();
      setActiveTier(tierLink.getAttribute("data-tier"));
      closeMenu();
      return;
    }

    if (goto) {
      const href = goto.getAttribute("href") || "";
      const hash = href.startsWith("#") ? href.slice(1) : "";
      if (hash) {
        event.preventDefault();
        setActiveTier(null);
        goto.closest("details[open]")?.removeAttribute("open");
        const path = hash.startsWith("/") ? hash : `/${hash}`;
        const targetId = goto.getAttribute("data-goto");
        pendingTarget.current = targetId;
        if (path === route) {
          pendingTarget.current = null;
          scrollToTarget(targetId);
        } else {
          window.location.hash = href;
        }
      }
      closeMenu();
      return;
    }

    const routeLink = element.closest('a[href^="#/"]');
    if (routeLink) {
      setActiveTier(null);
      closeMenu();
      routeLink.closest("details[open]")?.removeAttribute("open");
      routeLink.closest(".nav-menu")?.querySelector("details[open]")?.removeAttribute("open");
    }

    if (
      menuOpen &&
      mobileNav.current &&
      !mobileNav.current.contains(element) &&
      !menuButton.current?.contains(element)
    ) {
      closeMenu();
    }
  };

  const handleFormInput = (event) => {
    const name = event.target.name;
    if (!name || !formErrors[name]) return;
    setFormErrors((current) => ({ ...current, [name]: false }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const values = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim(),
      consent: formData.get("consent") === "on",
    };
    const errors = {
      name: !values.name,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email),
      message: values.message.length < 5,
      consent: !values.consent,
    };
    setFormErrors(errors);

    const firstInvalid = Object.keys(errors).find((key) => errors[key]);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid)?.focus();
      return;
    }
    setSubmitted(true);
    requestAnimationFrame(() => successMessage.current?.focus());
  };

  const handleSurveySubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const response = [
      `Service: ${formData.get("service") || "Not specified"}`,
      `Overall experience: ${formData.get("rating")} / 5`,
      `Customer care: ${formData.get("care") || "Not specified"}`,
      `Training and CPD relevance: ${formData.get("training") || "Not applicable"}`,
      `What worked well: ${String(formData.get("worked") || "").trim() || "Not provided"}`,
      `What could improve: ${String(formData.get("improve") || "").trim() || "Not provided"}`,
      `Name: ${String(formData.get("name") || "").trim() || "Not provided"}`,
      `Reply email: ${String(formData.get("email") || "").trim() || "Not provided"}`,
      `Permission to consider feedback as a testimonial: ${formData.get("testimonial") === "on" ? "Yes" : "No"}`,
    ].join("\n");
    const subject = encodeURIComponent("Panta service feedback");
    setSurveyEmail(
      `mailto:pantahealthcaresolutions@gmail.com?subject=${subject}&body=${encodeURIComponent(response)}`,
    );
  };

  return (
    <div id="app" onClick={handleClick}>
      <a className="skip-link" href="#main">Skip to main content</a>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="sprite"
      aria-hidden="true"
      focusable="false"
    >
      <symbol id="i-arrow" viewBox="0 0 24 24">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="m4 12 5 5L20 6" />
      </symbol>
      <symbol id="i-phone" viewBox="0 0 24 24">
        <path
          d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8.1 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2Z"
        />
      </symbol>
      <symbol id="i-mail" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 7 9 6 9-6" />
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </symbol>
      <symbol id="i-menu" viewBox="0 0 24 24">
        <path d="M3 6h18M3 12h18M3 18h18" />
      </symbol>
      <symbol id="i-close" viewBox="0 0 24 24">
        <path d="M5 5l14 14M19 5 5 19" />
      </symbol>
      <symbol id="i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></symbol>
      <symbol id="i-clipboard" viewBox="0 0 24 24">
        <rect x="6" y="4" width="12" height="17" rx="2" />
        <path d="M9 4V2h6v2M9 10h6M9 14h6" />
      </symbol>
      <symbol id="i-badge" viewBox="0 0 24 24">
        <circle cx="12" cy="9" r="6" />
        <path d="m8 14-2 8 6-3 6 3-2-8" />
      </symbol>
      <symbol id="i-file" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </symbol>
      <symbol id="i-shield" viewBox="0 0 24 24">
        <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5Z" />
        <path d="m9 12 2 2 4-4" />
      </symbol>
      <symbol id="i-pill" viewBox="0 0 24 24">
        <path d="m10.5 20.5-7-7a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7Z" />
        <path d="m8 8 8 8" />
      </symbol>
      <symbol id="i-users" viewBox="0 0 24 24">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </symbol>
      <symbol id="i-wrench" viewBox="0 0 24 24">
        <path
          d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.1-2.1Z"
        />
      </symbol>
      <symbol id="i-cap" viewBox="0 0 24 24">
        <path d="m2 9 10-5 10 5-10 5Z" />
        <path d="M6 11v4c0 1.5 3 3 6 3s6-1.5 6-3v-4" />
      </symbol>
      <symbol id="i-map" viewBox="0 0 24 24">
        <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2Z" />
        <path d="M9 4v14M15 6v14" />
      </symbol>
      <symbol id="i-lock" viewBox="0 0 24 24">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </symbol>
    </svg>

    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="siteHeader">
      <div className="container-fluid px-4 header-inner">
        <a
          className="brand"
          href="#/"
          aria-label="Panta Healthcare & Quality Solutions — home"
        >
          <img
            src={pantaLogo}
            className="logo-mark"
            style={{"width": "50px", "height": "50px", "objectFit": "contain"}}
            alt="panta healthcare solutions"
          />

          <span className="brand-word"
            >Panta Healthcare & Quality Solutions<small
              >Excellence in Health Quality Standards</small
            ></span
          >
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          <a href="#/about" data-nav aria-current={route === "/about" ? "page" : undefined}>About</a>
          <div className="nav-menu">
            <a href="#/services" data-nav aria-current={route === "/services" ? "page" : undefined}>Services</a>
            <details className="nav-menu__details">
              <summary aria-label="Open service shortcuts">
                <svg className="icon" aria-hidden="true"><use href="#i-chev" /></svg>
              </summary>
            <div className="dropdown">
              <div>
                <p className="drop-label">Tiers</p>
                <button className="dropdown-tier" type="button" data-tier="1"
                  >T1 - Basic Readiness<span
                    >A clear baseline and prioritised plan</span
                  ></button
                >
                <button className="dropdown-tier" type="button" data-tier="2"
                  >T2 - Standard Compliance<span
                    >Priority SOPs and hands-on implementation</span
                  ></button
                >
                <button className="dropdown-tier" type="button" data-tier="3"
                  >T3 - Comprehensive Certification<span
                    >Mock inspection and readiness verification</span
                  ></button
                >
              </div>
              <div>
                <p className="drop-label">Specialist services</p>
                <a href="#/services" data-goto="risk-assessment" data-interest={contactInterests.riskAssessment}
                  >Risk Assessment<span
                    >Six domains, register and ratings</span
                  ></a
                >
                <a href="#/services" data-goto="staff-training" data-interest={contactInterests.staffTraining}
                  >Staff Training<span>Customised training and continuing CPD</span></a
                >
                <a href="#/services" data-goto="quality-improvement" data-interest={contactInterests.qualityImprovement}
                  >Quality Improvement<span
                    >Four pillars for improvement that lasts</span
                  ></a
                >
                <a href="#/services" data-goto="ohs" data-interest={contactInterests.occupationalHealth}
                  >Occupational Health<span
                    >Medicals, certificates and OHS training</span
                  ></a
                >
              </div>
            </div>
            </details>
          </div>
          <a className="desktop-nav__extra" href="#/approach" data-nav aria-current={route === "/approach" ? "page" : undefined}>Approach</a>
          <a className="desktop-nav__extra" href="#/why-panta" data-nav aria-current={route === "/why-panta" ? "page" : undefined}>Why Panta</a>
          <a className="desktop-nav__extra" href="#/gallery" data-nav aria-current={route === "/gallery" ? "page" : undefined}>Gallery</a>
          <a className="desktop-nav__extra" href="#/survey" data-nav aria-current={route === "/survey" ? "page" : undefined}>Service feedback</a>
          <a className="desktop-nav__extra" href="#/contact" data-interest={contactInterests.unspecified} data-nav aria-current={route === "/contact" ? "page" : undefined}>Contact</a>
          {(() => {
            const tabletItems = [
              { href: "#/approach", path: "/approach", label: "Approach" },
              { href: "#/why-panta", path: "/why-panta", label: "Why Panta" },
              { href: "#/gallery", path: "/gallery", label: "Gallery" },
              { href: "#/survey", path: "/survey", label: "Service feedback" },
              {
                href: "#/contact",
                path: "/contact",
                label: "Contact",
                interest: contactInterests.unspecified,
              },
            ];
            const activeItem = tabletItems.find((item) => item.path === route);
            return (
              <details
                className="tablet-menu"
                onClick={(event) => {
                  if (event.target.closest("a")) {
                    event.currentTarget.open = false;
                  }
                }}
              >
                <summary
                  className="tablet-menu__trigger"
                  aria-current={activeItem ? "page" : undefined}
                >
                  <span>{activeItem ? activeItem.label : "More"}</span>
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-chev" />
                  </svg>
                </summary>
                <div className="tablet-menu__dropdown">
                  {tabletItems.map((item) => (
                    <a
                      key={item.path}
                      href={item.href}
                      data-nav
                      data-interest={item.interest}
                      aria-current={route === item.path ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </details>
            );
          })()}
        </nav>

        <div className="header-actions">
          <a
            className="btn btn--primary btn--sm header-cta"
            href="#/contact"
            data-goto="enquiry"
            data-interest={contactInterests.unspecified}
            ><span key={headerCtaIsCall ? "call" : "book"} className="header-cta__label">
              {headerCtaIsCall ? (
                <>
                  <svg className="icon" aria-hidden="true"><use href="#i-phone" /></svg>
                  082 782 4413
                </>
              ) : (
                "Book a consultation"
              )}
            </span></a
          >
          <button
            className="menu-btn"
            id="menuBtn"
            ref={menuButton}
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
            aria-label="Open menu"
          >
            <svg className="icon" aria-hidden="true"><use href="#i-menu" /></svg>
          </button>
        </div>
      </div>
    </header>

    <div className="mobile-nav" id="mobileNav" ref={mobileNav} hidden={!menuOpen}>
      <div className="mobile-head">
        <a
          className="brand"
          href="#/"
          aria-label="Panta Healthcare & Quality Solutions — home"
        >
          <img
            src={pantaLogo}
            className="logo-mark"
            style={{"width": "50px", "height": "50px", "objectFit": "contain"}}
            alt="panta healthcare solutions"
          />

          <span className="brand-word"
            >Panta Healthcare & Quality Solutions<small
              >Excellence in Health Quality Standards</small
            ></span
          >
        </a>
        <button className="mobile-close" id="closeNav" aria-label="Close menu" onClick={() => closeMenu(true)}>
          <svg className="icon" aria-hidden="true"><use href="#i-close" /></svg>
        </button>
      </div>
      <nav aria-label="Mobile">
        <a href="#/about">About</a>
        <a href="#/services">Services</a>
        <details>
          <summary>
            Packages &amp; specialist services
            <svg className="icon" aria-hidden="true"><use href="#i-chev" /></svg>
          </summary>
          <div className="sub">
            <p className="drop-label">Tiers</p>
            <button className="mobile-tier" type="button" data-tier="1">T1 - Basic Readiness</button>
            <button className="mobile-tier" type="button" data-tier="2">T2 - Standard Compliance</button>
            <button className="mobile-tier" type="button" data-tier="3">T3 - Comprehensive Certification</button>
            <p className="drop-label">Specialist services</p>
            <a href="#/services" data-goto="risk-assessment" data-interest={contactInterests.riskAssessment}>Risk Assessment</a>
            <a href="#/services" data-goto="staff-training" data-interest={contactInterests.staffTraining}>Staff Training</a>
            <a href="#/services" data-goto="quality-improvement" data-interest={contactInterests.qualityImprovement}>Quality Improvement</a>
            <a href="#/services" data-goto="ohs" data-interest={contactInterests.occupationalHealth}>Occupational Health</a>
          </div>
        </details>
        <a href="#/approach">Approach</a>
        <a href="#/why-panta">Why Panta</a>
        <a href="#/gallery">Gallery</a>
        <a href="#/survey">Service feedback</a>
        <a href="#/contact" data-interest={contactInterests.unspecified}>Contact</a>
      </nav>
      <div className="mobile-contact">
        <a href="tel:+27827824413">082 782 4413</a>
        <a href="mailto:pantahealthcaresolutions@gmail.com"
          >pantahealthcaresolutions@gmail.com</a
        >
        <address>55 Marguerite Crescent, Naturena, Johannesburg</address>
      </div>
      <a
        className="btn btn--primary btn--block"
        href="#/contact"
        data-goto="enquiry"
        data-interest={contactInterests.unspecified}
        >Book a consultation</a
      >
    </div>

    <main id="main" tabIndex="-1" ref={main}>
      <section className="page" id="page-home" hidden={route !== "/"}>
        <div className="hero">
          <BrandMotifs variant="home" />
          <div className="container hero-content">
            <p className="eyebrow eyebrow--light">
              Healthcare service compliance advisory · South Africa
            </p>
            <h1>
              Health quality standards should be <span>non-negotiable.</span>
            </h1>
            <p className="hero-lead">
              We help private and public health practices such as GP's, nurse-led clinics 
              and other professional health agencies to become genuinely inspection-ready 
              — and sustain quality care — 
              with practical systems, plain-language SOPs, continuous training and
              hands-on support from people who have worked inside the health sector.
            </p>
            <div className="hero-actions">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}
                >Book a readiness consultation
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
              <a className="btn btn--light" href="#/services"
                >Explore our services</a
              >
            </div>
            <p className="hero-trust">
              Est. 2022 · Naturena, Johannesburg · 30+ years' healthcare quality
              leadership
            </p>
          </div>
        </div>

        <div className="proof">
          <div className="container proof-grid">
            <div className="stat">
              <strong>30+</strong
              ><span>Years of healthcare quality leadership</span>
            </div>
            <div className="stat">
              <strong>3</strong><span>Service tiers, one standard</span>
            </div>
            <div className="stat">
              <strong>6</strong><span>Risk domains assessed</span>
            </div>
            <div className="stat">
              <strong>6</strong><span>Methodology phases</span>
            </div>
          </div>
        </div>

        <section className="training-proof" aria-label="Training credentials">
          <div className="container training-proof__grid">
            <div>
              <span className="training-proof__label">Training</span>
              <strong>QCTO-approved programmes</strong>
              <p>Health and Safety Assistance · OHS Officer · Home-Based Care</p>
              <a className="btn btn--secondary btn--sm training-proof__link" href="#/training">
                Explore programmes
                <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
            </div>
            <div>
              <span className="training-proof__label">Continuing development</span>
              <strong>Recognised HPCSA CPD service provider</strong>
              <p>Continuing professional development alongside tailored staff training.</p>
              <a className="btn btn--secondary btn--sm training-proof__link" href="#/continuing-development">
                Explore CPD options
                <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">The reality</p>
              <h2 className="h2">
                The comfortable middle ground is{" "}
                <span className="accent">gone.</span>
              </h2>
              <img
                className="circle-photo"
                src="https://images.pexels.com/photos/5452228/pexels-photo-5452228.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Clinical team reviewing healthcare compliance records and medicines together"
                width="280"
                height="280"
                loading="lazy"
              />
            </div>
            <div>
              <p className="lead">
                South Africa's compliance landscape is shifting fast. Every
                healthcare provider must understand and meet the standards that
                apply to their service.
              </p>
              <p>
                Compliance is not a checklist you complete the week before an
                inspection. It is a system — clinical governance, documentation,
                infection prevention, medicines management, staff competence and
                quality improvement working together.
              </p>
              <p>
                Panta was established in May 2022 to sit precisely in that gap:
                not as an auditor or a bureaucratic watchdog, but as a genuine
                advisory partner that rolls up its sleeves and gets the work
                done, together with you.
              </p>
              <a className="link-arrow" href="#/about"
                >Why we exist
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>

              <div className="commitments-row">
                {[
                  {
                    title: "Integrity over easy answers",
                    text: "Honest readiness feedback — never a comfortable report that fails at inspection.",
                    img: "https://images.pexels.com/photos/5722160/pexels-photo-5722160.jpeg?auto=compress&cs=tinysrgb&w=600",
                    alt: "Clinicians reviewing an inspection checklist",
                  },
                  {
                    title: "Evidence over intention",
                    text: "Records, registers and routines that prove the work is happening.",
                    img: "https://images.pexels.com/photos/6129444/pexels-photo-6129444.jpeg?auto=compress&cs=tinysrgb&w=600",
                    alt: "Doctor auditing clinical compliance documentation",
                  },
                  {
                    title: "Partnership over handover",
                    text: "Hands-on coaching for the people who use the system every day.",
                    img: "https://images.pexels.com/photos/35645527/pexels-photo-35645527.jpeg?auto=compress&cs=tinysrgb&w=600",
                    alt: "Healthcare staff practising clinical procedures together",
                  },
                  {
                    title: "Improvement over compliance theatre",
                    text: "Quality systems that keep working long after the visit.",
                    img: "https://images.pexels.com/photos/8460095/pexels-photo-8460095.jpeg?auto=compress&cs=tinysrgb&w=600",
                    alt: "Accredited medical consultation room",
                  },
                ].map((item) => (
                  <article className="commitment-thumb-card" key={item.title}>
                    <div className="commitment-thumb-card__media">
                      <img src={item.img} alt={item.alt} loading="lazy" />
                    </div>
                    <div className="commitment-thumb-card__body">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section section--paper" id="tiers">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">How we work</p>
              <h2 className="h2">Three tiers. One standard.</h2>
              <p className="lead">
                No one-size-fits-all. Choose where you enter — we handle the
                rest.
              </p>
            </div>
            <div className="cols-3">
              <article className="tier-card">
                <p className="tier-label">Tier 1</p>
                <h3>Basic Readiness Package</h3>
                <p className="best">
                  For practices preparing for inspection, with identified gaps,
                  or at the start of a compliance journey.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Baseline compliance assessment
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Certification readiness gap analysis
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Prioritised compliance gap report
                  </li>
                </ul>
                <div className="tier-foot">
                  <button className="link-arrow" type="button" data-tier="1"
                    >Explore Tier 1
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-arrow" /></svg
                  ></button>
                </div>
              </article>
              <article className="tier-card tier-card--gold">
                <p className="tier-label">Tier 2</p>
                <h3>Standard Compliance &amp; Implementation</h3>
                <p className="best">
                  For healthcare practices preparing for an assessment or unsure
                  of their current standing.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Everything in Tier 1
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Priority SOPs for your workflow
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Policy alignment and IPC support
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Implementation and document-control support
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Staff orientation
                  </li>
                </ul>
                <div className="tier-foot">
                  <button className="link-arrow" type="button" data-tier="2"
                    >Explore Tier 2
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-arrow" /></svg
                  ></button>
                </div>
              </article>
              <article className="tier-card tier-card--teal">
                <p className="tier-label">Tier 3</p>
                <h3>Comprehensive Inspection &amp; Certification Readiness</h3>
                <p className="best">
                  For practices seeking full inspection confidence or
                  accreditation readiness at the highest level.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Baseline assessment and prioritised gap report
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Full policy and SOP framework
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Implementation and document-control support
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >IPC and patient safety support
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Mock inspection and findings
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Readiness verification and action plan
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Post-inspection close-out support
                  </li>
                </ul>
                <div className="tier-foot">
                  <button className="link-arrow" type="button" data-tier="3"
                    >Explore Tier 3
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-arrow" /></svg
                  ></button>
                </div>
              </article>
            </div>
            <p className="tier-note">
              Fees are confirmed case by case after we scope your practice’s
              needs and the support required.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">What we cover</p>
              <h2 className="h2">Six areas. One system.</h2>
              <p className="lead">
                Compliance is not one document or one visit. It is the whole
                practice working to the same standard.
              </p>
            </div>
            <div className="cols-3">
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-clipboard" />
                  </svg>
                </div>
                <h3>Regulatory compliance</h3>
                <p>
                  Registration assistance, baseline assessments, inspection
                  files and mock inspections.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-badge" />
                  </svg>
                </div>
                <h3>Inspection readiness and NHI preparation</h3>
                <p>
                  Practical gap analysis against applicable standards, with a
                  pathway to strengthen inspection readiness and work towards
                  future NHI readiness.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-file" />
                  </svg>
                </div>
                <h3>Clinical governance</h3>
                <p>
                  SOPs, clinical and operational policies, document control and
                  evidence management.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                </div>
                <h3>Patient safety &amp; IPC</h3>
                <p>
                  Infection prevention, patient safety systems, user rights and
                  practical staff coaching.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-pill" />
                  </svg>
                </div>
                <h3>Medicines &amp; equipment</h3>
                <p>
                  Storage and cold chain, scheduling, stock control and
                  equipment compliance checks.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-users" />
                  </svg>
                </div>
                <h3>Staff development</h3>
                <p>
                  Continuous CPD, customised training for healthcare teams,
                  QCTO-approved programmes and competency development.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section section--teal">
          <span className="ghost" aria-hidden="true">STANDARD</span>
          <div className="container split split--narrow">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="h2">Practical. Honest. On your side.</h2>
              <p>
                We have sat on both sides of an inspection. We know what
                inspectors look for, what staff actually do under pressure, and
                what it takes to close the gap between the two.
              </p>
            </div>
            <ol className="principles">
              <li className="principle">
                <span className="principle-num" aria-hidden="true">1</span>
                <div>
                  <h3>Plain language, not jargon</h3>
                  <p>
                    Policies written so a receptionist, a locum and an inspector
                    can all follow them.
                  </p>
                </div>
              </li>
              <li className="principle">
                <span className="principle-num" aria-hidden="true">2</span>
                <div>
                  <h3>Systems that survive a busy Monday</h3>
                  <p>
                    We design for the practice you actually run, not the one in
                    a textbook.
                  </p>
                </div>
              </li>
              <li className="principle">
                <span className="principle-num" aria-hidden="true">3</span>
                <div>
                  <h3>Hands-on partnership</h3>
                  <p>
                    We do the work with you — drafting, coaching, checking and
                    fixing.
                  </p>
                </div>
              </li>
              <li className="principle">
                <span className="principle-num" aria-hidden="true">4</span>
                <div>
                  <h3>Honest assessment</h3>
                  <p>
                    If something is not ready, we say so early, while there is
                    still time to fix it.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="section section--paper">
          <div className="container split split--even">
            <div>
              <p className="eyebrow">Our method</p>
              <h2 className="h2">
                Six phases from first conversation to{" "}
                <span className="accent">verified readiness.</span>
              </h2>
              <p className="lead">
                Every engagement follows the same disciplined path. The depth
                changes with your tier; the standard does not.
              </p>
              <a className="link-arrow" href="#/approach"
                >See the full approach
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
            </div>
            <div className="phases">
              <article className="phase">
                <span className="phase-label">Phase 01</span>
                <h3>Discover</h3>
                <p>
                  Understand the practice, its people, its pressures and its
                  starting point.
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 02</span>
                <h3>Assess</h3>
                <p>
                  Measure against the regulatory and accreditation standard that
                  applies.
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 03</span>
                <h3>Prioritise</h3>
                <p>Rank gaps by patient risk, inspection risk and effort.</p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 04</span>
                <h3>Implement</h3>
                <p>
                  Draft SOPs, align policies and put workable systems in place.
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 05</span>
                <h3>Embed</h3>
                <p>
                  Train staff, test the system and correct what does not hold.
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 06</span>
                <h3>Verify</h3>
                <p>
                  Mock inspection, evidence check and a clear readiness verdict.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--gold quote-panel">
          <div className="container">
            <blockquote>
              “We are not here to audit you. We are here to make sure you are
              ready.”
            </blockquote>
            <cite>The Panta approach</cite>
          </div>
        </section>

        <section className="section section--dark cta-band">
          <span className="ghost" aria-hidden="true">READY</span>
          <div className="container">
            <p className="eyebrow eyebrow--light">Start here</p>
            <h2>Find out where you actually stand.</h2>
            <p>
              A 30-minute readiness conversation. No obligation, no sales script
              — just an honest view of your practice and the next sensible step.
            </p>
            <div className="cta-actions">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}
                >Book a consultation
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
              <a className="btn btn--light" href="tel:+27827824413"
                >Call 082 782 4413</a
              >
            </div>
          </div>
        </section>
      </section>

      <section className="page" id="page-about" hidden={route !== "/about"}>
        <header
          className="page-hero page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/6129444/pexels-photo-6129444.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="about" />
          <div className="container">
            <p className="eyebrow">About Panta</p>
            <h1>
              Built for the gap between good care and{" "}
              <span className="accent">provable care.</span>
            </h1>
            <p className="lead">
              Panta Healthcare & Quality Solutions is a South African healthcare quality
              partner supporting practices and providers across the sector to
              meet applicable standards and sustain safe, person-centred care.
            </p>
          </div>
        </header>

        <section className="section">
          <span className="ghost ghost--left" aria-hidden="true">OUR STORY</span>
          <div className="container split">
            <div>
              <p className="eyebrow">Our story</p>
              <h2 className="h2">
                Established to make compliance{" "}
                <span className="accent">doable.</span>
              </h2>
              <p className="lead">
                Panta was founded in May 2022 in Naturena, Johannesburg, after
                three decades of watching good practices struggle with a system
                that rarely explains itself.
              </p>
            </div>
            <div>
              <p>
                Healthcare quality in South Africa is not short of standards. It
                is short of practical help to meet them. Small practices are
                expected to interpret dense regulation, write their own
                policies, train their own staff and produce evidence on demand —
                usually while seeing patients.
              </p>
              <p>
                Panta exists to close that gap. We bring 30+ years of healthcare
                quality leadership into the practice, alongside your team, and
                leave behind systems your staff can actually run.
              </p>
              <p>
                We work across primary and specialist care, nurse-led services,
                sub-acute facilities, occupational health and other healthcare
                settings. Some clients come to us before an inspection. Others
                come after a bad result. Most
                stay because the system we build makes the next inspection
                uneventful.
              </p>
              <div className="note-card">
                <strong>Our position</strong>
                We are advisers, not auditors. We do not issue certifications
                and we do not pretend to. We prepare you so that the body that
                does issue them finds nothing to argue with.
              </div>
            </div>
          </div>
        </section>

        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">What guides us</p>
              <h2 className="h2">Four commitments we do not trade away.</h2>
            </div>
            <div className="cols-2">
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-shield" />
                  </svg>
                </div>
                <h3>Integrity over easy answers</h3>
                <p>
                  If your practice is not ready, we will tell you. A comfortable
                  report that fails at inspection helps nobody.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-file" />
                  </svg>
                </div>
                <h3>Evidence over intention</h3>
                <p>
                  Good intentions do not survive an inspection. We build the
                  records, registers and routines that prove the work is
                  happening.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-users" />
                  </svg>
                </div>
                <h3>Partnership over handover</h3>
                <p>
                  We do not drop a folder at reception and leave. We coach the
                  people who have to use the system every day.
                </p>
              </article>
              <article className="focus-card">
                <div className="focus-icon">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-badge" />
                  </svg>
                </div>
                <h3>Improvement over compliance theatre</h3>
                <p>
                  A file that exists only for inspection is a liability. We
                  build quality improvement that keeps working after the visit.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container split split--narrow">
            <div>
              <p className="eyebrow">Leadership</p>
              <h2 className="h2">
                Experience from inside the system. Delivered as a team.
              </h2>
              <p>
                Panta's team draws on practical experience across healthcare
                quality, clinical governance, accreditation and frontline
                service delivery. We work alongside your people, bringing
                different perspectives together to make standards clear and
                systems practical for everyday use.
              </p>
              <div className="note-card note-card--gold">
                <strong>Built with your team</strong>
                We listen, share knowledge and develop solutions together — so
                the people who use the system can understand it, own it and
                sustain it.
              </div>
            </div>
            <div>
              <div
                className="portrait"
                role="img"
                aria-label="Placeholder for a Panta team photograph"
              >
                <span aria-hidden="true">TEAM</span>
              </div>
              <p className="portrait-note">
                Team photograph placeholder — replace with approved team
                photography before launch.
              </p>
            </div>
          </div>
        </section>

        <section className="section section--teal">
          <div className="container split split--even">
            <div>
              <p className="eyebrow">Who we work with</p>
              <h2 className="h2">
                Small enough to notice. Experienced enough to fix it.
              </h2>
              <p>
                Our clients share one thing: they would rather build a proper
                system than gamble on an inspection.
              </p>
            </div>
            <ul className="checklist" style={{"fontSize": "1rem"}}>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" /></svg
                >Primary care practices and multi-disciplinary teams
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" /></svg
                >Specialist and nurse-led practices
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" /></svg
                >Sub-acute and rehabilitation facilities
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" /></svg
                >Occupational health services
              </li>
              <li>
                <svg className="icon" aria-hidden="true">
                  <use href="#i-check" /></svg
                >New practices preparing to register
              </li>
            </ul>
          </div>
        </section>

        <section className="section section--dark cta-band">
          <div className="container">
            <p className="eyebrow eyebrow--light">Next step</p>
            <h2>Talk to someone who has been there.</h2>
            <p>
              Tell us where your practice is today. We will tell you what we
              would do next — and whether you need us at all.
            </p>
            <div className="cta-actions">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}
                >Book a consultation
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
              <a className="btn btn--light" href="#/services">See our services</a>
            </div>
          </div>
        </section>
      </section>
      <section className="page" id="page-services" hidden={route !== "/services"}>
        <header
          className="page-hero page-hero--teal page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/8460095/pexels-photo-8460095.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="services" />
          <div className="container">
            <p className="eyebrow">Services</p>
            <h1>
              Three tiers. One standard.{" "}
              <span className="accent">Your starting point.</span>
            </h1>
            <p className="lead">
              Panta does not offer a one-size-fits-all solution. Each tier is
              built for a different readiness level, budget and sense of
              urgency. You choose where you enter.
            </p>
          </div>
        </header>

        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Compare</p>
              <h2 className="h2">What is included, by tier.</h2>
              <p className="lead">
                Not sure which tier fits? Start with a readiness conversation.
                We will tell you honestly where you are — even if the next step
                is not with us.
              </p>
            </div>
            <div className="table-wrap">
              <table>
                <caption>
                  Service tier comparison. Scope is confirmed after a readiness
                  assessment.
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Included</th>
                    <th scope="col">Tier 1 — Basic Readiness</th>
                    <th scope="col">Tier 2 — Standard Compliance</th>
                    <th scope="col">Tier 3 — Comprehensive Certification</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Baseline compliance assessment</th>
                    <td data-label="Tier 1"><span className="yes">Yes</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Practice registration assistance</th>
                    <td data-label="Tier 1"><span className="yes">Yes</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Gap analysis and prioritised report</th>
                    <td data-label="Tier 1"><span className="yes">Yes</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Priority SOP drafting</th>
                    <td data-label="Tier 1"><span className="yes">Yes</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Full policy framework</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2">Alignment of existing policies</td>
                    <td data-label="Tier 3">
                      <span className="yes">Full framework</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">SOP implementation support</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">IPC and patient safety support</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Compliance file packaging</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Staff orientation and training</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2"><span className="yes">Yes</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Mock inspection</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2"><span className="no">—</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                  <tr>
                    <th scope="row">Readiness verification and action plan</th>
                    <td data-label="Tier 1"><span className="no">—</span></td>
                    <td data-label="Tier 2"><span className="no">—</span></td>
                    <td data-label="Tier 3"><span className="yes">Yes</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="table-note">
              Fees are scoped case by case after we understand your service and
              support needs. Training can be added to any tier.
              Occupational health is a separate add-on.
            </p>
          </div>
        </section>

        <section className="section section--paper" id="tier-1">
          <div className="container">
            <article className="service-detail">
              <div className="service-head">
                <span className="tier-label">Tier 1</span>
                <h2>Basic Readiness Package</h2>
              </div>
              <div className="service-meta">
                <span className="chip chip--teal">Entry level</span
                ><span className="chip">Assessment</span
                ><span className="chip">Prioritised plan</span>
              </div>
              <div className="split split--even">
                <div>
                  <p className="lead">
                    A clear, honest baseline — and a plan for what to fix first.
                  </p>
                  <p>
                    For practices preparing for inspection, already aware of
                    gaps, or at the start of a compliance journey. Tier 1 tells
                    you where you stand and what matters most, without
                    committing to a full implementation programme.
                  </p>
                  <p>
                    <strong>Best for:</strong> practices that need direction
                    before they need hands-on support.
                  </p>
                </div>
                <div>
                  <h3 className="h3">What is included</h3>
                  <ul className="checklist">
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Baseline compliance assessment against the applicable
                      standard
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Practice registration assistance
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Certification readiness gap analysis
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Prioritised compliance gap report
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Priority SOP drafting for the highest-risk areas
                    </li>
                  </ul>
                  <a
                    className="btn btn--primary"
                    href="#/contact"
                    data-goto="enquiry"
                    data-interest={contactInterests.tier1}
                    >Enquire about Tier 1
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-arrow" /></svg
                  ></a>
                </div>
              </div>
            </article>

            <article className="service-detail" id="tier-2">
              <div className="service-head">
                <span className="tier-label">Tier 2</span>
                <h2>Standard Compliance &amp; Implementation</h2>
              </div>
              <div className="service-meta">
                <span className="chip chip--teal">Implementation focus</span
                ><span className="chip">Implementation</span
                ><span className="chip">Staff orientation</span>
              </div>
              <div className="split split--even">
                <div>
                  <p className="lead">
                    We do not just identify the gaps. We close them with you.
                  </p>
                  <p>
                    For healthcare practices preparing for a first assessment,
                    or unsure of their current standing.
                    Tier 2 covers the policies, SOPs, infection prevention and
                    patient safety work needed to run a compliant practice day
                    to day.
                  </p>
                  <p>
                    <strong>Best for:</strong> practices that want a working
                    system, not just a report.
                  </p>
                </div>
                <div>
                  <h3 className="h3">What is included</h3>
                  <ul className="checklist">
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Everything in Tier 1
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Full policy framework aligned to your practice
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >SOP implementation support and document control
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Infection prevention, patient safety and user rights
                      support
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Equipment and device compliance guidance
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Compliance file packaging and staff orientation
                    </li>
                  </ul>
                  <a
                    className="btn btn--primary"
                    href="#/contact"
                    data-goto="enquiry"
                    data-interest={contactInterests.tier2}
                    >Enquire about Tier 2
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-arrow" /></svg
                  ></a>
                </div>
              </div>
            </article>

            <article className="service-detail" id="tier-3">
              <div className="service-head">
                <span className="tier-label">Tier 3</span>
                <h2>Comprehensive Inspection &amp; Certification Readiness</h2>
              </div>
              <div className="service-meta">
                <span className="chip chip--teal">Highest assurance</span
                ><span className="chip">Mock inspection</span
                ><span className="chip">Verification</span>
              </div>
              <div className="split split--even">
                <div>
                  <p className="lead">
                    Full inspection confidence, tested before it counts.
                  </p>
                  <p>
                    For healthcare providers seeking comprehensive inspection
                    readiness or working towards relevant accreditation. Tier 3
                    builds the complete system, then tests it under realistic
                    conditions.
                  </p>
                  <p>
                    <strong>Best for:</strong> practices that cannot afford to
                    find out at inspection.
                  </p>
                </div>
                <div>
                  <h3 className="h3">What is included</h3>
                  <ul className="checklist">
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Everything in Tier 2
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >All required SOPs and policies
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Full mock inspection with findings
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Readiness verification against the applicable standard
                    </li>
                    <li>
                      <svg className="icon" aria-hidden="true">
                        <use href="#i-check" /></svg
                      >Post-inspection action plan and close-out support
                    </li>
                  </ul>
                  <a
                    className="btn btn--primary"
                    href="#/contact"
                    data-goto="enquiry"
                    data-interest={contactInterests.tier3}
                    >Enquire about Tier 3
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-arrow" /></svg
                  ></a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section" id="specialist">
          <span className="ghost" aria-hidden="true">SPECIALIST</span>
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Specialist services</p>
              <h2 className="h2">
                Targeted work where the risk is{" "}
                <span className="accent">concentrated.</span>
              </h2>
              <p className="lead">
                These services can stand alone or be added to any tier.
              </p>
            </div>
            <div className="spec-grid">
              <article className="spec-card" id="risk-assessment" tabIndex={-1}>
                <h3>Risk Assessment</h3>
                <p>
                  A structured assessment across six domains, with a risk
                  register, ratings and mitigation priorities.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Clinical and patient safety
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Infection prevention and control
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Medicines management
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Equipment and environment
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Records and information governance
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Workforce competence
                  </li>
                </ul>
              </article>
              <article className="spec-card" id="staff-training" tabIndex={-1}>
                <h3>Staff Training &amp; Development</h3>
                <p>
                  Continuous professional development and customised training
                  that help healthcare teams put policy into everyday practice.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Infection prevention and control
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Patient safety and incident reporting
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Records, consent and confidentiality
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Medicines and equipment handling
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Customised GP and healthcare team training
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >QCTO-approved Health and Safety Assistance, OHS Officer and
                    Home-Based Care programmes
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >HPCSA CPD opportunities
                  </li>
                </ul>
              </article>
              <article className="spec-card" id="quality-improvement" tabIndex={-1}>
                <h3>Quality Improvement Planning</h3>
                <p>
                  A four-pillar improvement plan that gives the practice a
                  measurable cycle rather than a once-off clean-up.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Measure and baseline
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Prioritise and plan
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Implement and monitor
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Review and sustain
                  </li>
                </ul>
              </article>
              <article className="spec-card" id="ohs" tabIndex={-1}>
                <h3>Occupational Health Add-on</h3>
                <p>
                  Support for practices running occupational health services,
                  from medicals and certificates to OHS training and
                  record-keeping.
                </p>
                <ul className="checklist">
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Medical surveillance support
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Certificate and record templates
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >OHS training and orientation
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Compliance file integration
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--dark cta-band">
          <div className="container">
            <p className="eyebrow eyebrow--light">Not sure where to start?</p>
            <h2>Let us scope it with you.</h2>
            <p>
              Tell us about your practice and what is prompting the review. We
              will recommend the smallest sensible engagement — not the biggest
              one we can sell.
            </p>
            <div className="cta-actions">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest=""
                >Book a readiness conversation
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
              <a className="btn btn--light" href="tel:+27827824413"
                >Call 082 782 4413</a
              >
            </div>
          </div>
        </section>
      </section>
      <section className="page" id="page-approach" hidden={route !== "/approach"}>
        <header
          className="page-hero page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1600&q=80")',
          }}
        >
          <BrandMotifs variant="approach" />
          <div className="container">
            <p className="eyebrow">Our approach</p>
            <h1>
              Compliance is a system, not a{" "}
              <span className="accent">scramble.</span>
            </h1>
            <p className="lead">
              Every Panta engagement follows six disciplined phases. The depth
              changes with your tier. The standard does not.
            </p>
          </div>
        </header>

        <section className="section section--folio">
          <span className="ghost ghost--left" aria-hidden="true">METHOD</span>
          <span className="folio-number" aria-hidden="true">06</span>
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">The methodology</p>
              <h2 className="h2">From first conversation to verified readiness.</h2>
              <p className="lead">
                We start by understanding the practice as it actually runs, then
                build outward from the highest-risk gaps.
              </p>
            </div>
            <div className="phases">
              <article className="phase">
                <span className="phase-label">Phase 01</span>
                <h3>Discover</h3>
                <p>
                  We walk the practice, meet the team and understand workflows,
                  records and pressure points. No assumptions from a distance.
                </p>
                <p className="phase-output">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" /></svg
                  ><span>Output: practice profile and scope confirmation</span>
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 02</span>
                <h3>Assess</h3>
                <p>
                  We measure the practice against the regulatory and
                  accreditation standard that applies to it, using evidence
                  rather than impression.
                </p>
                <p className="phase-output">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" /></svg
                  ><span>Output: scored assessment and evidence log</span>
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 03</span>
                <h3>Prioritise</h3>
                <p>
                  Gaps are ranked by patient risk, inspection risk and effort.
                  You get a sequence, not an overwhelming list.
                </p>
                <p className="phase-output">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" /></svg
                  ><span>Output: prioritised gap report</span>
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 04</span>
                <h3>Implement</h3>
                <p>
                  We draft the SOPs, align the policies, set up registers and
                  build the compliance file with your team.
                </p>
                <p className="phase-output">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" /></svg
                  ><span>Output: implemented policy and SOP set</span>
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 05</span>
                <h3>Embed</h3>
                <p>
                  Staff are trained and orientated. We test the system in real
                  conditions and correct what does not hold.
                </p>
                <p className="phase-output">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" /></svg
                  ><span
                    >Output: training register and competency sign-off</span
                  >
                </p>
              </article>
              <article className="phase">
                <span className="phase-label">Phase 06</span>
                <h3>Verify</h3>
                <p>
                  A mock inspection tests the evidence, the files and the
                  people. You receive a clear readiness verdict and a close-out
                  plan.
                </p>
                <p className="phase-output">
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" /></svg
                  ><span>Output: readiness report and action plan</span>
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="section section--paper">
          <div className="container split split--narrow">
            <div>
              <p className="eyebrow">Quality improvement</p>
              <h2 className="h2">
                A cycle, not a <span className="accent">clean-up.</span>
              </h2>
              <p>
                Inspection readiness decays the moment the file closes. Our
                quality improvement planning gives the practice a repeating
                cycle it can run without us.
              </p>
              <div className="note-card">
                <strong>What good looks like</strong>
                A named owner, a monthly review, a visible measure and a short
                record of what changed. That is enough to keep a system alive.
              </div>
            </div>
            <ol className="principles">
              <li className="principle">
                <span className="principle-num" aria-hidden="true">1</span>
                <div>
                  <h3>Measure and baseline</h3>
                  <p>
                    Know what you are improving before you start changing it.
                  </p>
                </div>
              </li>
              <li className="principle">
                <span className="principle-num" aria-hidden="true">2</span>
                <div>
                  <h3>Prioritise and plan</h3>
                  <p>Choose the few changes that reduce the most risk.</p>
                </div>
              </li>
              <li className="principle">
                <span className="principle-num" aria-hidden="true">3</span>
                <div>
                  <h3>Implement and monitor</h3>
                  <p>
                    Make the change visible, assign an owner and check it
                    monthly.
                  </p>
                </div>
              </li>
              <li className="principle">
                <span className="principle-num" aria-hidden="true">4</span>
                <div>
                  <h3>Review and sustain</h3>
                  <p>
                    Keep what works, fix what drifted and record the learning.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="section">
          <div className="container split split--even">
            <div>
              <p className="eyebrow">Working together</p>
              <h2 className="h2">What we need from you.</h2>
              <p>
                We do the heavy lifting, but a compliance system only works when
                the practice owns it. Our best results come from clients who
                give us three things.
              </p>
            </div>
            <div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">01</span>
                <div>
                  <h3>A decision-maker in the room</h3>
                  <p>
                    Someone who can approve policy changes and allocate staff
                    time without a committee meeting.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">02</span>
                <div>
                  <h3>Honest access</h3>
                  <p>
                    Real files, real registers and real staff routines —
                    including the parts that are not working.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">03</span>
                <div>
                  <h3>A little protected time</h3>
                  <p>
                    A short weekly slot for the internal lead to work through
                    actions with us.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--dark cta-band">
          <div className="container">
            <p className="eyebrow eyebrow--light">Start the method</p>
            <h2>Begin with an honest assessment.</h2>
            <p>
              The first phase is a conversation, not a contract. We will tell
              you what we see and what we would do next.
            </p>
            <div className="cta-actions">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}
                >Book a consultation
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
              <a className="btn btn--light" href="#/services">Compare the tiers</a>
            </div>
          </div>
        </section>
      </section>
      <section className="page" id="page-why" hidden={route !== "/why-panta"}>
        <header
          className="page-hero page-hero--teal page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/5722160/pexels-photo-5722160.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="why" />
          <div className="container">
            <p className="eyebrow">Why Panta</p>
            <h1>
              We prepare healthcare providers to{" "}
              <span className="accent">sustain quality healthcare.</span>
            </h1>
            <p className="lead">
              Our ambition is to be a game-changing partner across the
              healthcare system — empowering teams with customer-focused
              systems, continuous training and support to sustain quality care.
            </p>
          </div>
        </header>

        <section className="section">
          <div className="container split split--narrow">
            <div>
              <p className="eyebrow">The difference</p>
              <h2 className="h2">
                Six reasons practices keep us{" "}
                <span className="accent">on call.</span>
              </h2>
              <p className="lead">
                We are not the biggest consultancy. We are deliberately small,
                hands-on and accountable for the result.
              </p>
              <div className="note-card note-card--gold">
                <strong>Our promise</strong>
                If we do not believe we can move your practice to a genuinely
                stronger position, we will say so before you sign anything.
              </div>
            </div>
            <div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">01</span>
                <div>
                  <h3>Operator experience, not theory</h3>
                  <p>
                    Our guidance comes from 30+ years inside healthcare quality,
                    accreditation and clinical governance — not from a textbook.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">02</span>
                <div>
                  <h3>We write for your practice</h3>
                  <p>
                    No generic template pack. SOPs and policies are written
                    around your workflows, your staff and your patient mix.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">03</span>
                <div>
                  <h3>We stay for implementation</h3>
                  <p>
                    Identifying a gap is the easy part. We help close it, train
                    the team and check that the fix holds.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">04</span>
                <div>
                  <h3>Honest, early warnings</h3>
                  <p>
                    You hear about a serious gap while there is still time to
                    act — not in a report after the inspection.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">05</span>
                <div>
                  <h3>One standard across three tiers</h3>
                  <p>
                    Every tier is built on the same methodology. You are
                    choosing depth, not a lower quality of thinking.
                  </p>
                </div>
              </div>
              <div className="reason">
                <span className="reason-num" aria-hidden="true">06</span>
                <div>
                  <h3>Systems your staff can run</h3>
                  <p>
                    The measure of our work is what happens on the days we are
                    not there.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="proof">
          <div className="container proof-grid">
            <div className="stat">
              <strong>30+</strong
              ><span>Years of healthcare quality leadership</span>
            </div>
            <div className="stat">
              <strong>6</strong><span>Risk domains assessed</span>
            </div>
            <div className="stat">
              <strong>4</strong><span>Quality improvement pillars</span>
            </div>
            <div className="stat">
              <strong>2022</strong
              ><span>Established in Naturena, Johannesburg</span>
            </div>
          </div>
        </div>

        <section className="section section--paper">
          <div className="container testimonial-panel">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2 className="h2">Your experience helps us improve.</h2>
              <p className="lead">
                We are gathering feedback from the practices and teams we
                support. We will only publish a testimonial with the client's
                permission.
              </p>
            </div>
            <a className="btn btn--primary" href="#/survey">
              Share service feedback
              <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
            </a>
          </div>
        </section>

        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Good fit / poor fit</p>
              <h2 className="h2">
                We work best with practices that want the truth.
              </h2>
            </div>
            <div className="cols-2">
              <div
                className="note-card"
                style={{"background": "#fff", "borderLeftColor": "var(--teal-700)"}}
              >
                <strong>A good fit if you…</strong>
                <ul className="checklist" style={{"marginTop": "0.75rem"}}>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Want a working system, not a folder for the shelf
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Can give a decision-maker and a little protected time
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >Prefer plain answers, even when they are uncomfortable
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-check" /></svg
                    >See compliance as patient safety, not paperwork
                  </li>
                </ul>
              </div>
              <div className="note-card note-card--gold" style={{"background": "#fff"}}>
                <strong>Probably not a fit if you…</strong>
                <ul className="checklist" style={{"marginTop": "0.75rem"}}>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-close" /></svg
                    >Want a certificate without changing anything
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-close" /></svg
                    >Need a signature by Friday and nothing else
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-close" /></svg
                    >Are looking for the cheapest possible document pack
                  </li>
                  <li>
                    <svg className="icon" aria-hidden="true">
                      <use href="#i-close" /></svg
                    >Do not want staff involved in the process
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--gold quote-panel">
          <div className="container">
            <blockquote>
              “The measure of our work is what happens on the days we are not
              there.”
            </blockquote>
            <cite>The Panta standard</cite>
          </div>
        </section>

        <section className="section section--dark cta-band">
          <div className="container">
            <p className="eyebrow eyebrow--light">Ready to talk?</p>
            <h2>Let's find the shortest honest route to ready.</h2>
            <p>
              Bring your questions, your last inspection report or just the knot
              in your stomach. We will start there.
            </p>
            <div className="cta-actions">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}
                >Book a consultation
                <svg className="icon" aria-hidden="true">
                  <use href="#i-arrow" /></svg
              ></a>
              <a className="btn btn--light" href="#/about">Meet Panta</a>
            </div>
          </div>
        </section>
      </section>
      <section className="page" id="page-contact" hidden={route !== "/contact"}>
        <header
          className="page-hero page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/6809658/pexels-photo-6809658.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="contact" />
          <div className="container">
            <p className="eyebrow">Contact</p>
            <h1>
              Start with an honest <span className="accent">conversation.</span>
            </h1>
            <p className="lead">
              Tell us where your practice is today. We will tell you what we
              would do next — and whether you need us at all.
            </p>
          </div>
        </header>

        <section className="section">
          <div className="container contact-layout">
            <div>
              <h2 className="h2" style={{"fontSize": "1.6rem"}}>Talk to Panta</h2>
              <p>
                We reply to enquiries within one business day. For urgent
                inspection deadlines, please call.
              </p>
              <ul className="contact-list">
                <li>
                  <span className="contact-icon"
                    ><svg className="icon" aria-hidden="true">
                      <use href="#i-phone" /></svg
                  ></span>
                  <div>
                    <span className="label">Phone</span
                    ><a href="tel:+27827824413">082 782 4413</a><br /><a
                      href="tel:+27636859226"
                      >063 685 9226</a
                    >
                  </div>
                </li>
                <li>
                  <span className="contact-icon"
                    ><svg className="icon" aria-hidden="true">
                      <use href="#i-mail" /></svg
                  ></span>
                  <div>
                    <span className="label">Email</span
                    ><a href="mailto:pantahealthcaresolutions@gmail.com"
                      >pantahealthcaresolutions@gmail.com</a
                    >
                  </div>
                </li>
                <li>
                  <span className="contact-icon"
                    ><svg className="icon" aria-hidden="true">
                      <use href="#i-pin" /></svg
                  ></span>
                  <div>
                    <span className="label">Office</span>
                    <address>
                      55 Marguerite Crescent<br />Naturena, Johannesburg<br />Gauteng,
                      South Africa
                    </address>
                  </div>
                </li>
              </ul>
              <h3 className="h3" style={{"marginTop": "2rem"}}>Business hours</h3>
              <ul className="hours">
                <li>
                  <span>Monday – Thursday</span><strong>08:00 – 17:00</strong>
                </li>
                <li><span>Friday</span><strong>08:00 – 16:00</strong></li>
                <li>
                  <span>Weekends &amp; public holidays</span
                  ><strong>Closed</strong>
                </li>
              </ul>
              <p className="map-note">
                <strong>Visits by appointment.</strong> We work on-site at
                practices across Gauteng and support clients nationally. Office
                visits are by arrangement only.
              </p>
            </div>

            <div className="form-card" id="enquiry">
              <h2>Book a readiness consultation</h2>
              <p className="form-intro">
                A 30-minute conversation. No obligation and no sales script.
              </p>
              <form id="enquiryForm" noValidate hidden={submitted} onSubmit={handleSubmit} onChange={handleFormInput}>
                <div className="cols-2" style={{"gap": "0 1rem"}}>
                  <div className="field">
                    <label htmlFor="name"
                      >Full name <span aria-hidden="true">*</span></label
                    >
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-describedby="name-error" aria-invalid={formErrors.name || undefined}
                    />
                    <span className="hint" id="name-error" hidden={!formErrors.name}
                      >Please enter your name.</span
                    >
                  </div>
                  <div className="field">
                    <label htmlFor="practice">Practice name</label>
                    <input
                      id="practice"
                      name="practice"
                      type="text"
                      autoComplete="organization"
                    />
                  </div>
                </div>
                <div className="cols-2" style={{"gap": "0 1rem"}}>
                  <div className="field">
                    <label htmlFor="email"
                      >Email <span aria-hidden="true">*</span></label
                    >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-describedby="email-error" aria-invalid={formErrors.email || undefined}
                    />
                    <span className="hint" id="email-error" hidden={!formErrors.email}
                      >Please enter a valid email address.</span
                    >
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="interest">What are you interested in?</label>
                  <select
                    id="interest"
                    name="interest"
                    value={selectedInterest}
                    onChange={(event) => setSelectedInterest(event.target.value)}
                  >
                    <option value="">Select an option</option>
                    <option value={contactInterests.tier1}>{contactInterests.tier1}</option>
                    <option value={contactInterests.tier2}>{contactInterests.tier2}</option>
                    <option value={contactInterests.tier3}>{contactInterests.tier3}</option>
                    <option value={contactInterests.riskAssessment}>
                      {contactInterests.riskAssessment}
                    </option>
                    <option value={contactInterests.staffTraining}>
                      {contactInterests.staffTraining}
                    </option>
                    <option value={contactInterests.qualityImprovement}>
                      {contactInterests.qualityImprovement}
                    </option>
                    <option value={contactInterests.occupationalHealth}>
                      {contactInterests.occupationalHealth}
                    </option>
                    <option value={contactInterests.unspecified}>
                      {contactInterests.unspecified}
                    </option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="message"
                    >What is prompting the review?
                    <span aria-hidden="true">*</span></label
                  >
                  <textarea
                    id="message"
                    name="message"
                    required
                    aria-describedby="message-error"
                    placeholder="e.g. inspection scheduled, new practice, previous findings, general readiness…" aria-invalid={formErrors.message || undefined}
                  ></textarea>
                  <span className="hint" id="message-error" hidden={!formErrors.message}
                    >Please tell us a little about your practice.</span
                  >
                </div>
                <label className="consent">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    aria-describedby="consent-error" aria-invalid={formErrors.consent || undefined}
                  />
                  <span
                    >I agree that Panta may contact me about this enquiry. See
                    the <a href="#/privacy">privacy notice</a>.
                    <span id="consent-error" className="hint" hidden={!formErrors.consent}
                      >Please confirm consent.</span
                    ></span
                  >
                </label>
                <button className="btn btn--primary btn--block" type="submit">
                  Send enquiry
                  <svg className="icon" aria-hidden="true">
                    <use href="#i-arrow" />
                  </svg>
                </button>
                <p className="form-note">
                  Fields marked * are required. This demo form does not transmit
                  data.
                </p>
              </form>
              <div
                className="success-panel"
                id="formSuccess"
                ref={successMessage}
                hidden={!submitted}
                role="status"
                tabIndex="-1"
              >
                <h2>Thank you — your enquiry is ready to send.</h2>
                <p>
                  In the live site this would reach the Panta inbox and you
                  would receive a reply within one business day. For now, please
                  call <a href="tel:+27827824413">082 782 4413</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">What happens next</p>
              <h2 className="h2">Three steps, no pressure.</h2>
            </div>
            <ol className="steps">
              <li>
                <h3>We listen</h3>
                <p>
                  A short call to understand your practice, your deadline and
                  your concerns.
                </p>
              </li>
              <li>
                <h3>We scope</h3>
                <p>
                  We recommend the smallest sensible engagement and explain what
                  it will and will not fix.
                </p>
              </li>
              <li>
                <h3>You decide</h3>
                <p>
                  No obligation. If we are not the right fit, we will say so and
                  point you elsewhere.
                </p>
              </li>
            </ol>
          </div>
        </section>
      </section>
      <section className="page" id="page-survey" hidden={route !== "/survey"}>
        <header
          className="page-hero page-hero--teal page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/7578797/pexels-photo-7578797.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="survey" />
          <div className="container">
            <p className="eyebrow">Service feedback</p>
            <h1>
              Help us keep improving{" "}
              <span className="accent">quality healthcare.</span>
            </h1>
            <p className="lead">
              Thank you for working with Panta. Your feedback helps us make our
              support more practical, responsive and useful for healthcare
              teams.
            </p>
          </div>
        </header>
        <section className="section">
          <div className="container container--narrow">
            <div className="form-card">
              <h2>Tell us about your experience</h2>
              <p className="form-intro">
                This should take about two minutes. Please do not include
                patient names or other identifiable health information.
              </p>
              {!surveyEmail ? (
                <form onSubmit={handleSurveySubmit}>
                  <div className="field">
                    <label htmlFor="survey-service">Which service did you receive?</label>
                    <select id="survey-service" name="service">
                      <option value="">Select a service (optional)</option>
                      <option>Compliance readiness and implementation</option>
                      <option>Risk assessment</option>
                      <option>Staff training or CPD</option>
                      <option>Occupational health and safety</option>
                      <option>Other support</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="survey-rating">Overall, how would you rate your experience? *</label>
                    <select id="survey-rating" name="rating" required defaultValue="">
                      <option value="" disabled>Select a rating</option>
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Good</option>
                      <option value="3">3 — Fair</option>
                      <option value="2">2 — Poor</option>
                      <option value="1">1 — Very poor</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="survey-care">Did our team listen and respond to your needs?</label>
                    <select id="survey-care" name="care" defaultValue="">
                      <option value="">Select an option (optional)</option>
                      <option>Always</option>
                      <option>Usually</option>
                      <option>Sometimes</option>
                      <option>Not yet</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="survey-training">How relevant was the training or CPD to your work?</label>
                    <select id="survey-training" name="training" defaultValue="">
                      <option value="">Not applicable / not sure</option>
                      <option>Very relevant</option>
                      <option>Relevant</option>
                      <option>Somewhat relevant</option>
                      <option>Not relevant</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="survey-worked">What worked well?</label>
                    <textarea id="survey-worked" name="worked" />
                  </div>
                  <div className="field">
                    <label htmlFor="survey-improve">What could we improve?</label>
                    <textarea id="survey-improve" name="improve" />
                  </div>
                  <div className="cols-2" style={{"gap": "0 1rem"}}>
                    <div className="field">
                      <label htmlFor="survey-name">Your name (optional)</label>
                      <input id="survey-name" name="name" autoComplete="name" />
                    </div>
                    <div className="field">
                      <label htmlFor="survey-email">Email (optional)</label>
                      <input id="survey-email" name="email" type="email" autoComplete="email" />
                    </div>
                  </div>
                  <label className="consent">
                    <input type="checkbox" name="testimonial" />
                    <span>
                      I am open to being contacted about a possible testimonial.
                      This is not permission to publish my comments.
                    </span>
                  </label>
                  <button className="btn btn--primary btn--block" type="submit">
                    Prepare feedback email
                    <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
                  </button>
                  <p className="form-note">
                    This site does not store or transmit survey responses.
                    Submitting prepares an email draft; choose “Open email
                    draft” below to review it and press Send.
                  </p>
                </form>
              ) : (
                <div className="success-panel" role="status">
                  <h2>Your feedback email is ready.</h2>
                  <p>
                    Review your answers in your email app, then press Send to
                    share them with Panta.
                  </p>
                  <a className="btn btn--primary" href={surveyEmail}>
                    Open email draft
                    <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
                  </a>
                  <button
                    className="link-arrow"
                    type="button"
                    onClick={() => setSurveyEmail("")}
                  >
                    Edit or prepare another response
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </section>
      <section className="page" id="page-training" hidden={route !== "/training"}>
        <header
          className="page-hero page-hero--teal page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/35645527/pexels-photo-35645527.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="training" />
          <div className="container">
            <p className="eyebrow">QCTO-approved training</p>
            <h1>
              Practical learning for safer{" "}
              <span className="accent">healthcare.</span>
            </h1>
            <p className="lead">
              Explore training for workplace safety, occupational health and
              safety coordination, and person-centred home-based care.
            </p>
          </div>
        </header>
        <section className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Programmes</p>
              <h2 className="h2">Build skills teams can use at work.</h2>
              <p className="lead">
                These summaries outline the focus of each programme. The
                learning areas below are indicative; confirm the current
                qualification title, curriculum, entry criteria and assessment
                requirements with Panta before enrolment.
              </p>
            </div>
            <div className="cols-3">
              <article className="spec-card">
                <p className="eyebrow">Programme 01</p>
                <h3>Health and Safety Assistance</h3>
                <p>
                  Foundational skills for recognising workplace hazards,
                  following safe procedures and supporting a safer healthcare
                  environment.
                </p>
                <h4>Indicative learning areas</h4>
                <ul className="checklist">
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Health and safety roles and responsibilities</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Hazard identification and basic risk controls</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Safe work practices, housekeeping and infection prevention</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Incident reporting and emergency awareness</li>
                </ul>
              </article>
              <article className="spec-card">
                <p className="eyebrow">Programme 02</p>
                <h3>Occupational Health and Safety Officer</h3>
                <p>
                  Development for people who support or coordinate workplace
                  health and safety activities, including monitoring risks and
                  keeping practical records.
                </p>
                <h4>Indicative learning areas</h4>
                <ul className="checklist">
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>OHS systems, responsibilities and consultation</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Workplace inspections and risk-control follow-up</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Incident investigation and corrective actions</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Emergency readiness, records and reporting</li>
                </ul>
              </article>
              <article className="spec-card">
                <p className="eyebrow">Programme 03</p>
                <h3>Home-Based Care</h3>
                <p>
                  Person-centred care skills for supporting people in their
                  homes while respecting dignity, privacy, safety and the
                  agreed care plan.
                </p>
                <h4>Indicative learning areas</h4>
                <ul className="checklist">
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Professional conduct, communication and boundaries</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Infection prevention and a safe home environment</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Everyday support, observation and timely escalation</li>
                  <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Care notes, confidentiality and working with families</li>
                </ul>
              </article>
            </div>
            <div className="note-card note-card--gold training-course-note">
              <strong>Programme details are confirmed before enrolment.</strong>
              Course titles, module sequence, assessment and certification
              depend on the applicable QCTO-approved curriculum and Panta's
              current delivery scope.
            </div>
            <div className="cta-actions training-page-cta">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.staffTraining}>
                Ask about a programme
                <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn--secondary" href="#/continuing-development">
                Explore continuing development
              </a>
            </div>
          </div>
        </section>
      </section>
      <section
        className="page"
        id="page-continuing-development"
        hidden={route !== "/continuing-development"}
      >
        <header
          className="page-hero page-hero--teal page-hero--with-image"
          style={{
            "--hero-image":
              'url("https://images.pexels.com/photos/8761667/pexels-photo-8761667.jpeg?auto=compress&cs=tinysrgb&w=1600")',
          }}
        >
          <BrandMotifs variant="cpd" />
          <div className="container">
            <p className="eyebrow">Continuing development</p>
            <h1>
              Learning that supports quality{" "}
              <span className="accent">over time.</span>
            </h1>
            <p className="lead">
              Practical CPD and tailored development can help healthcare
              professionals connect new learning to the work they do every day.
            </p>
          </div>
        </header>
        <section className="section">
          <div className="container split split--narrow">
            <div>
              <p className="eyebrow">A useful starting point</p>
              <h2 className="h2">Make learning relevant, applied and reflective.</h2>
              <p>
                The World Health Organization highlights the importance of a
                capable, quality health workforce. For a practice, continuing
                development is most useful when it responds to a real learning
                need and helps staff strengthen everyday care and systems.
              </p>
              <p>
                Panta is a recognised HPCSA CPD service provider and can support
                continuing professional development alongside customised
                healthcare-team training.
              </p>
            </div>
            <div className="note-card">
              <strong>Check activity details before booking.</strong>
              CPD points and recognition depend on the relevant professional
              board and the specific activity. Confirm the current HPCSA
              requirements, activity approval and points with Panta before
              enrolling; attendance alone should not be taken as confirmation
              of CPD credit.
            </div>
          </div>
        </section>
        <section className="section section--paper">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">A practical CPD cycle</p>
              <h2 className="h2">From a learning need to a better routine.</h2>
              <p className="lead">
                A simple draft framework for turning development into
                improvement at work.
              </p>
            </div>
            <ol className="steps">
              <li>
                <h3>Identify a need</h3>
                <p>Start with a practice challenge, professional goal or standard to strengthen.</p>
              </li>
              <li>
                <h3>Choose relevant learning</h3>
                <p>Select a suitable CPD activity or team session and check its recognition and points.</p>
              </li>
              <li>
                <h3>Apply it at work</h3>
                <p>Translate learning into a specific action, discussion or improvement to a routine.</p>
              </li>
              <li>
                <h3>Reflect and record</h3>
                <p>Review what changed, capture learning evidence and identify the next development need.</p>
              </li>
            </ol>
          </div>
        </section>
        <section className="section">
          <div className="container split split--even">
            <div>
              <p className="eyebrow">Possible focus areas</p>
              <h2 className="h2">Develop the skills that sustain care.</h2>
              <p>
                Session content can be tailored to the roles, services and
                priorities of each healthcare team.
              </p>
            </div>
            <ul className="checklist">
              <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Infection prevention and patient safety</li>
              <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Clinical governance, SOPs and documentation</li>
              <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Communication, user rights and person-centred care</li>
              <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Medicines, equipment and workplace safety</li>
              <li><svg className="icon" aria-hidden="true"><use href="#i-check" /></svg>Quality improvement and learning from incidents</li>
            </ul>
          </div>
        </section>
        <section className="section section--paper">
          <div className="container container--narrow">
            <div className="section-head">
              <p className="eyebrow">Further reading</p>
              <h2 className="h2">Check current guidance.</h2>
            </div>
            <ul className="resource-links">
              <li>
                <a href="https://www.hpcsa.co.za/cpd" target="_blank" rel="noreferrer">
                  HPCSA continuing professional development information
                  <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.who.int/teams/health-workforce/health-workforce-education-and-training"
                  target="_blank"
                  rel="noreferrer"
                >
                  WHO health workforce education and training
                  <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
                </a>
              </li>
            </ul>
            <div className="cta-actions training-page-cta">
              <a className="btn btn--primary" href="#/contact" data-goto="enquiry" data-interest={contactInterests.staffTraining}>
                Discuss CPD for your team
                <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn btn--secondary" href="#/training">View QCTO programmes</a>
            </div>
          </div>
        </section>
      </section>
      <GalleryPage active={route === "/gallery"} BrandMotifs={BrandMotifs} />
      <ShapesTestPage active={route === "/shapes-test"} />
      <PrivacyPage active={route === "/privacy"} />
      <TermsPage active={route === "/terms"} />
      <PaiaPage active={route === "/paia"} />
      <DisclaimerPage active={route === "/disclaimer"} />
    </main>
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{"textAlign": "center"}}>
            <a
              className="brand"
              style={{"display": "grid", "justifyContent": "center", "textAlign": "center"}}
              href="#/"
              aria-label="Panta Healthcare & Quality Solutions — home"
            >
              <img
                src={pantaLogo}
                style={{"width": "100px", "height": "100px", "objectFit": "contain", "margin": "0px auto"}}
                alt="panta healthcare solutions"
              />
              <span className="brand-word"
                >Panta Healthcare & Quality Solutions<small
                  >Excellence in Health Quality Standards</small
                ></span
              >
            </a>
            <p>
              Practical compliance, training and quality improvement for South
              African healthcare practices.
            </p>
            <p className="footer-meta">Est. May 2022 · Naturena, Johannesburg</p>
          </div>
          <div>
            <h3>Services</h3>
            <button className="footer-tier" type="button" data-tier="1">Basic Readiness</button>
            <button className="footer-tier" type="button" data-tier="2">Standard Compliance</button>
            <button className="footer-tier" type="button" data-tier="3">Comprehensive Certification</button>
            <a href="#/services" data-goto="risk-assessment" data-interest={contactInterests.riskAssessment}>Risk Assessment</a>
            <a href="#/services" data-goto="staff-training" data-interest={contactInterests.staffTraining}>Staff Training</a>
            <a href="#/services" data-goto="quality-improvement" data-interest={contactInterests.qualityImprovement}>Quality Improvement</a>
            <a href="#/services" data-goto="ohs" data-interest={contactInterests.occupationalHealth}>Occupational Health</a>
          </div>
          <div>
            <h3>Company</h3>
            <a href="#/about">About Panta</a>
            <a href="#/approach">Our approach</a>
            <a href="#/why-panta">Why Panta</a>
            <a href="#/gallery">Gallery</a>
            <a href="#/survey">Service feedback</a>
            <a href="#/shapes-test">Shapes test lab</a>
            <a href="#/contact" data-interest={contactInterests.unspecified}>Contact</a>
            <a href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}>Book a consultation</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="tel:+27827824413">082 782 4413</a>
            <a href="tel:+27636859226">063 685 9226</a>
            <a href="mailto:pantahealthcaresolutions@gmail.com"
              >pantahealthcaresolutions@gmail.com</a
            >
            <p style={{"marginTop": "0.6rem"}}>
              55 Marguerite Crescent<br />Naturena, Johannesburg<br />Gauteng,
              South Africa
            </p>
          </div>
        </div>
        <div className="footer-legal">
          <span>© 2026 Panta Healthcare & Quality Solutions. All rights reserved.</span>
          <span>
            <a href="#/privacy" aria-current={route === "/privacy" ? "page" : undefined}>Privacy</a>
            <a href="#/terms" aria-current={route === "/terms" ? "page" : undefined}>Terms</a>
            <a href="#/paia" aria-current={route === "/paia" ? "page" : undefined}>PAIA</a>
            <a href="#/disclaimer" aria-current={route === "/disclaimer" ? "page" : undefined}>Disclaimer</a>
          </span>
        </div>
        <p className="footer-disclaimer">
          Panta Healthcare & Quality Solutions provides advisory, training and quality
          improvement services. We do not issue certification or accreditation,
          and we are not a regulatory body. Client outcomes depend on
          implementation within the practice.
        </p>
      </div>
    </footer>

    <TierDialog tier={activeTier} onClose={() => setActiveTier(null)} />

    <div className={`mobile-cta${scrolled && route !== "/contact" ? " visible" : ""}${route === "/contact" ? " is-hidden" : ""}`} id="mobileCta">
      <a className="call" href="tel:+27827824413"
        ><svg className="icon" aria-hidden="true"><use href="#i-phone" /></svg
        >&nbsp;Call</a
      >
      <a className="book" href="#/contact" data-goto="enquiry" data-interest={contactInterests.unspecified}
        >Book a consultation</a
      >
    </div>
    </div>
  );
}
