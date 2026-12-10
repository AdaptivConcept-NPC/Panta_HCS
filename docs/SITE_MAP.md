# Panta Healthcare Solutions — Site Map & Content Definition

**Version:** 1.0 (planning)  
**Date:** 7 December 2026  
**Sources:** `Panta.pdf` (39-page company profile), `Design_Doc.docx` (brand palette), `DESIGN_SYSTEM.md`  
**Status:** Ready for copywriting, design and build. Items marked **Confirm** require client input.  
**Companion:** `DESIGN_SYSTEM.md` — visual system, components, accessibility and React implementation.

---

## Contents

1. [Purpose, audience and goals](#1-purpose-audience-and-goals)
2. [Information architecture principles](#2-information-architecture-principles)
3. [Sitemap](#3-sitemap)
4. [Route table](#4-route-table)
5. [Global content](#5-global-content)
6. [Page content definitions](#6-page-content-definitions)
7. [Content models](#7-content-models)
8. [Copy deck: reusable blocks](#8-copy-deck-reusable-blocks)
9. [SEO and metadata plan](#9-seo-and-metadata-plan)
10. [Content gaps and client decisions](#10-content-gaps-and-client-decisions)
11. [Build and content phases](#11-build-and-content-phases)
12. [Appendix: source page map](#appendix-source-page-map)

**Status tags used in this document**

| Tag | Meaning |
|---|---|
| **Extracted** | Taken from the company profile; factual and approved unless marked otherwise |
| **Proposed** | Recommended web copy or structure; needs client approval |
| **Rewrite** | Source copy exists but needs correction or web adaptation |
| **Confirm** | Missing fact, asset or decision required from the client |
| **Placeholder** | Do not publish until real content is supplied |

---

## 1. Purpose, audience and goals

### 1.1 Site purpose

The website must do four jobs:

1. **Establish authority** — position Panta as a specialist South African healthcare compliance advisory practice, not a generic consultant.
2. **Explain the offer** — make the three service tiers, four specialist services and methodology easy to understand.
3. **Convert** — turn practice owners and managers into booked readiness consultations or qualified enquiries.
4. **Support discovery** — rank for the regulatory and practical questions practices are already searching.

### 1.2 Audiences

| Audience | What they need | Primary pages |
|---|---|---|
| **Healthcare practice owners and providers** | Confidence that their service is inspection-ready; a clear starting point; someone who understands the regulator | Home, Services, Tier pages, Why Panta |
| **Doctors, nurses and other health professionals** | Relevant compliance, documentation, privacy, clinical governance and ongoing development | Services, Training, Approach |
| **Practice managers and healthcare teams** | Practical implementation, SOPs, continuous training, evidence files, manageable timelines | Services, Staff Training, QI, Approach |
| **New practice founders** | Registration assistance, baseline compliance, first inspection | Tier 1, Contact |
| **Healthcare groups / multi-site owners** | Consistent systems across sites, risk oversight, training evidence | Risk Assessment, QI, Contact |
| **Occupational health buyers** | Medicals, fitness certificates, OHS training | Occupational Health page |

### 1.3 Conversion goals

| Priority | Conversion | Where it happens |
|---|---|---|
| 1 | **Booked readiness consultation** | Header CTA, hero, CTA bands, `/book` |
| 2 | **Qualified enquiry** | `/contact` form, service page CTAs |
| 3 | **Phone call** | Utility bar, contact strip, sticky mobile CTA |
| 4 | **Email** | Footer, contact page, service pages |
| 5 | **Resource download** (phase 2) | Insights articles, checklist PDF |

### 1.4 Success metrics

- Consultation requests per month (primary).
- Contact form completion rate.
- Phone and email click-throughs.
- Organic sessions to service pages.
- Scroll depth and CTA clicks on the three tier pages.
- Insights article assisted conversions.
- Core Web Vitals and accessibility scores.

---

## 2. Information architecture principles

1. **One offer hierarchy.** Three tiers are the spine; specialist services support them; occupational health is an add-on. Never present seven equal services.
2. **Service pages are the SEO engine.** Each tier and specialist service gets a dedicated, indexable page with unique copy, FAQs and schema.
3. **Trust before transaction.** The About, Approach and Why Panta pages carry the claims; service pages can then focus on fit and outcomes.
4. **One primary CTA per page.** Secondary actions are phone/email or “compare packages”.
5. **Answer the reader's next question.** Each page ends with the logical next step and 3–6 internal links.
6. **Mobile-first.** Practice owners will often browse on a phone between patients. Keep sections short, CTAs reachable and tables stacked.
7. **Content is reusable.** Values, phases, domains, modules and pillars are data models, not one-off page copy.
8. **No fabricated proof.** Testimonials, client logos and outcome statistics appear only when supplied and consented.

---

## 3. Sitemap

```
/
├── about
│   └── #story, #director, #vision-mission, #values, #reach
├── services
│   ├── basic-readiness                 (Tier 1)
│   ├── standard-compliance             (Tier 2)
│   ├── comprehensive-certification     (Tier 3)
│   ├── risk-assessment
│   ├── staff-training
│   ├── quality-improvement
│   └── occupational-health
├── approach
│   └── #methodology
├── why-panta
│   └── #partnership
├── insights
│   ├── nhi-accreditation-readiness
│   ├── inspection-readiness-checklist
│   ├── healthcare-risk-register
│   ├── quality-improvement-plan
│   ├── staff-training-evidence
│   └── medicines-management-gaps
├── contact
├── book
├── legal
│   ├── privacy-policy
│   ├── cookie-policy
│   └── terms
├── thank-you
├── 404
├── sitemap.xml
└── robots.txt
```

**Phase 2 / optional**

- `/insights/[slug]` — additional articles.
- `/resources` — downloadable checklists and templates (lead magnets).
- `/about/founder` — expanded director bio if the content justifies a separate page.
- `/services/occupational-health/medicals` — only if occupational health becomes a major line.
- `/case-studies` — only with real, consented cases.
- `/faq` — only if the FAQ content outgrows the service pages.

---

## 4. Route table

| Route | Page | Template | Indexable | Priority | Primary CTA |
|---|---|---|---|---|---|
| `/` | Home | Home | Yes | 1.0 | Book a readiness consultation |
| `/about` | About Panta | Editorial | Yes | 0.8 | Read the director's note |
| `/services` | Services hub | Hub | Yes | 0.9 | Find your starting point |
| `/services/basic-readiness` | Tier 1 — Basic Readiness | Service detail | Yes | 0.8 | Request a Tier 1 quote |
| `/services/standard-compliance` | Tier 2 — Standard Compliance & Implementation | Service detail | Yes | 0.8 | Request a Tier 2 quote |
| `/services/comprehensive-certification` | Tier 3 — Comprehensive Inspection & Certification Readiness | Service detail | Yes | 0.8 | Request a Tier 3 quote |
| `/services/risk-assessment` | Risk Assessment | Service detail | Yes | 0.8 | Request a risk assessment |
| `/services/staff-training` | Staff Training & Development | Service detail | Yes | 0.8 | Discuss staff training |
| `/services/quality-improvement` | Quality Improvement Planning | Service detail | Yes | 0.8 | Build your QI plan |
| `/services/occupational-health` | Occupational Health & Safety | Service detail | Yes | 0.6 | Request a quote |
| `/approach` | Our Approach & Methodology | Editorial | Yes | 0.7 | Book a consultation |
| `/why-panta` | Why Panta | Editorial | Yes | 0.7 | Book a consultation |
| `/insights` | Insights | Hub | Yes | 0.6 | Book a consultation |
| `/insights/[slug]` | Article | Article | Yes | 0.5 | Contextual service CTA |
| `/contact` | Contact | Contact | Yes | 0.8 | Send an enquiry |
| `/survey` | Service Feedback | Feedback | Yes | 0.4 | Share service feedback |
| `/training` | QCTO Training Programmes | Programme overview | Yes | 0.7 | Ask about a programme |
| `/continuing-development` | Continuing Development & CPD | Editorial / service | Yes | 0.7 | Discuss CPD for your team |
| `/book` | Book a consultation | Booking | Yes | 0.9 | Request consultation |
| `/legal/privacy-policy` | Privacy & POPIA | Legal | Yes | 0.2 | Contact us |
| `/legal/cookie-policy` | Cookie Policy | Legal | Yes | 0.2 | Contact us |
| `/legal/terms` | Terms of Use | Legal | Yes | 0.2 | Contact us |
| `/thank-you` | Thank you | Utility | No | — | Back to home |
| `/404` | Not found | Utility | No | — | Explore services |

**URL rules**

- Lowercase, hyphenated, no dates, no file extensions.
- Keep service URLs stable; if a name changes, add a 301 redirect.
- Use `/services/[slug]` for both tiers and specialist services so the content model stays simple.
- No trailing slashes; pick one convention and redirect the other.

---

## 5. Global content

### 5.1 Utility bar

| Element | Copy | Link |
|---|---|---|
| Phone | 082 782 4413 | `tel:+27827824413` |
| Email | pantahealthcaresolutions@gmail.com | `mailto:pantahealthcaresolutions@gmail.com` |
| Location | Naturena, Johannesburg | `/contact` |

**Rules:** hidden below 768px; phone and email are links; analytics event on click.

### 5.2 Header navigation

| Label | Href | Children |
|---|---|---|
| About | `/about` | — |
| Services | `/services` | See 5.3 |
| Our Approach | `/approach` | — |
| Why Panta | `/why-panta` | — |
| Insights | `/insights` | — |
| Contact | `/contact` | — |
| **Book a consultation** | `/book` | Button |

**Services dropdown**

| Group | Item | Description |
|---|---|---|
| **Tiers** | Basic Readiness | A clear baseline and prioritised gap report |
| | Standard Compliance & Implementation | Priority SOPs, policy alignment and hands-on support |
| | Comprehensive Certification Readiness | Full implementation, mock inspection and readiness verification |
| **Specialist services** | Risk Assessment | Six domains, a risk register and a rating methodology |
| | Staff Training & Development | Customised training, continuing CPD and QCTO-approved programmes |
| | Quality Improvement Planning | Four pillars for improvement that lasts |
| **Value-added** | Occupational Health & Safety | Medicals, fitness certificates and OHS training |

**Rules:** tier choices open accessible detail modals without leaving the current page; specialist-service choices open the services hub. Close the dropdown on route change, Escape and outside click.

### 5.3 Footer

**Column 1 — Brand**

> Panta Healthcare Solutions supports healthcare practices and providers across the sector to build inspection-ready, patient-centred quality systems — practically, ethically and for the long term.
>
> Est. 2022 · Naturena, Johannesburg

**Column 2 — Services**

- Basic Readiness Package
- Standard Compliance & Implementation
- Comprehensive Certification Readiness
- Risk Assessment
- Staff Training & Development
- Quality Improvement Planning
- Occupational Health & Safety

**Column 3 — Company**

- About
- Our Approach
- Why Panta
- Insights
- Contact
- Service feedback
- Book a consultation

**Column 4 — Contact**

- 55 Marguerite Crescent, Naturena, Johannesburg, Gauteng
- 082 782 4413 / 063 685 9226
- pantahealthcaresolutions@gmail.com
- www.pantahealthcare.co.za

**Legal row**

- Privacy & POPIA
- Cookie Policy
- Terms of Use
- PAIA Manual (**Confirm** — only if required)
- Disclaimer: “Panta Healthcare Solutions provides advisory and implementation support. Inspection and accreditation outcomes remain the responsibility of the practice and the relevant authority.”
- © 2026 Panta Healthcare Solutions. All rights reserved.

**Social links** — **Confirm**; do not render empty icons.

### 5.4 Contact details

| Field | Value |
|---|---|
| Business name | Panta Healthcare Solutions |
| Address | 55 Marguerite Crescent, Naturena, Johannesburg, Gauteng |
| Phone 1 | 082 782 4413 |
| Phone 2 | 063 685 9226 |
| Email | pantahealthcaresolutions@gmail.com |
| Website | www.pantahealthcare.co.za |
| Hours | **Confirm** — proposed Monday–Friday, 08:00–17:00 |
| Service area | **Confirm** — South Africa, with Johannesburg/Gauteng base |

### 5.5 CTA library

| Context | Primary label | Secondary label |
|---|---|---|
| Home hero | Book a readiness consultation | Explore our services |
| Home final | Book a readiness consultation | Call 082 782 4413 |
| Services hub | Find your starting point | Talk to us |
| Tier 1 | Request a Tier 1 quote | Compare packages |
| Tier 2 | Request a Tier 2 quote | Compare packages |
| Tier 3 | Request a Tier 3 quote | Compare packages |
| Risk | Request a risk assessment | See the six domains |
| Training | Discuss staff training | Explore the modules |
| QI | Build your QI plan | See the four pillars |
| Occupational health | Request an OHS quote | Talk to us |
| About | Read the director's note | Explore our approach |
| Approach | Book a consultation | See the packages |
| Why Panta | Book a consultation | Read our approach |
| Insights index | Book a consultation | Browse articles |
| Article | Book a readiness consultation | Explore the related service |
| Contact | Send an enquiry | Call 082 782 4413 |
| Book | Request consultation | Call 082 782 4413 |

### 5.6 Announcement bar (optional)

Use only when there is a real, time-bound update. Example:

> **NHI readiness:** Panta is working towards NHI readiness. Current support focuses on applicable standards and inspection readiness. [Learn more →](/services)

**Rules:** dismissible; store dismissal in a cookie/localStorage; do not use fake urgency; do not stack with the utility bar on mobile.

### 5.7 Cookie consent

> We use essential cookies to make this site work. With your permission, we also use analytics cookies to understand how the site is used. You can change your choice at any time. [Privacy policy](/legal/privacy-policy)

Buttons: **Accept analytics** · **Essential only** · **Manage preferences**

**Rules:** no analytics scripts before consent; remember the choice; do not block the page behind a full-screen modal on mobile.

### 5.8 404 page copy

**H1:** “This page has moved — or never existed.”

**Body:** “The link may be out of date. Try the services page, or contact us and we'll point you in the right direction.”

**Links:** Home · Services · Insights · Contact

**CTA:** Book a readiness consultation

### 5.9 500 page copy

**H1:** “Something went wrong on our side.”

**Body:** “Please try again in a moment. If it keeps happening, call us on 082 782 4413 or email pantahealthcaresolutions@gmail.com.”

**CTA:** Back to home

### 5.10 Thank-you page

**H1:** “Thank you — we've received your request.”

**Body:** “A member of the Panta team will respond within one business day. If your enquiry is urgent, call 082 782 4413.”

**Next steps:**

1. We review your practice context and the service you're interested in.
2. We contact you to arrange a focused readiness conversation.
3. You leave with a clear view of the gaps, priorities and the right next step.

**CTA:** Back to home · Read our approach

---

## 6. Page content definitions

Each page definition includes the route, template, goal, SEO, H1, section order, proposed copy, source and notes. Copy marked **Proposed** is a recommendation and must be approved by the client. Long source paragraphs are broken into web-friendly sections.

### 6.1 Home — `/`

| Field | Definition |
|---|---|
| **Template** | Home |
| **Goal** | Establish the conviction, explain the three-tier offer, build trust and drive a booked consultation |
| **Audience** | Healthcare providers, practice owners and managers who are unsure where to start |
| **SEO title** | Healthcare Compliance & Inspection Readiness — Panta |
| **Meta description** | Panta Healthcare Solutions helps healthcare practices and providers become inspection-ready and sustain quality care through practical compliance, training and quality improvement. |
| **H1** | Health quality standards should be non-negotiable. |
| **Primary CTA** | Book a readiness consultation |
| **Secondary CTA** | Explore our services |
| **Schema** | `Organization`, `WebSite`, `Service` (three tiers), `FAQPage` (if the home FAQ is used) |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `HeroFullBleed` | See 6.1.1 | Extracted p.3 + Proposed |
| 2 | Proof strip | `StatBand` | 30+ years · 3 service tiers · 6 risk domains · 6 methodology phases | Extracted p.3, p.19, p.24 |
| 3 | Training credentials | `CredentialStrip` | QCTO-approved training and HPCSA CPD service provider, with links to programme and CPD details | Client-provided; confirm approved course details |
| 4 | The reality | `EditorialSplit` | See 6.1.2 | Extracted p.3, p.5 |
| 5 | Three tiers | `ServiceTierGrid` | See 6.1.3; Tier 1 has 3 items, Tier 2 has 5, Tier 3 has 7 | Extracted p.11–13 + client notes |
| 6 | What we cover | `FocusAreaGrid` | 6 focus areas | Extracted p.6 |
| 7 | Our approach | `EditorialSplit` + `PrincipleList` | See 6.1.4 | Extracted p.16–18 |
| 8 | Methodology | `ProcessRail` | 6 phases | Extracted p.19–20 |
| 9 | Three foundations | `ThreeCardFeature` + `PullQuote` | Risk · Training · QI | Extracted p.24–37 |
| 10 | Why Panta | `NumberedFeatureList` | 5 reasons | Extracted p.21 |
| 11 | Director's quote | `QuotePanel` | Founder quote | Extracted p.4 |
| 12 | CTA band | `CTABand` | See 6.1.5 | Proposed |
| 13 | Contact strip | `ContactStrip` | Address, phones, email | Extracted p.38 |

#### 6.1.1 Hero copy

**Eyebrow:** Healthcare compliance advisory · South Africa

**H1:** Health quality standards should be non-negotiable.

**Subheadline:** We help healthcare practices and providers across the sector become genuinely inspection-ready — and sustain quality care — with practical systems, plain-language SOPs, continuous training and hands-on support from people who have worked inside the system.

**Primary CTA:** Book a readiness consultation → `/book`

**Secondary CTA:** Explore our services → `/services`

**Trust line:** Est. 2022 · Naturena, Johannesburg · 30+ years' healthcare quality leadership

**Visual direction:** documentary photograph of a diverse healthcare team in a care setting; teal and gold diagonal bands bottom-right; a circular detail image overlapping the lower-left corner; charcoal scrim behind the headline.

#### 6.1.2 “The reality” copy

**Eyebrow:** The reality

**H2:** The comfortable middle ground is gone.

**Body:**

> South Africa's healthcare compliance landscape is shifting fast. Every healthcare service needs to understand and meet the standards that apply to it. Compliance is not a checklist you complete the week before an inspection. It is a system — clinical governance, documentation, infection prevention, medicines management, staff competence and quality improvement working together.

> Compliance is not a checklist you complete the week before an inspection. It is a system — clinical governance, documentation, infection prevention, medicines management, staff competence and quality improvement working together.

> Panta was established in May 2022 to sit precisely in that gap: not as an auditor or a bureaucratic watchdog, but as a genuine advisory partner that rolls up its sleeves and gets the work done, together with you.

**CTA:** Why we exist → `/about`

**Visual:** circular photo of a practice manager and clinician reviewing files; gold square marker; ghost spine “The reality”; oversized “01”.

#### 6.1.3 Three tiers copy

**Eyebrow:** How we work

**H2:** Three tiers. One standard.

**Lead:** No one-size-fits-all. Choose where you enter — we handle the rest.

| Card | Tier | Title | Best for | Inclusions | CTA |
|---|---|---|---|---|---|
| 1 | Tier 1 | Basic Readiness Package | Healthcare providers preparing for inspection or with identified gaps | Baseline assessment · Readiness gap analysis · Prioritised report | View Tier 1 |
| 2 | Tier 2 | Standard Compliance & Implementation Package | Healthcare services preparing for an assessment or needing implementation support | Everything in Tier 1 · Priority SOPs · Policy alignment · IPC support · Staff orientation | View Tier 2 |
| 3 | Tier 3 | Comprehensive Inspection & Readiness Package | Services seeking comprehensive inspection readiness or working towards relevant accreditation | Everything in Tier 2 · Full framework · Mock inspection · Readiness verification · Close-out support | View Tier 3 |

**Card footer:** Fees are confirmed case by case after scoping the service and support needs.

#### 6.1.4 “Our approach” copy

**Eyebrow:** Our approach

**H2:** We don't consult from a distance. We build from the inside.

**Body:**

> Most compliance firms hand you a gap report and disappear. The report documents the problem, names the risk and quantifies the distance — then gets filed away while the practice carries on exactly as before. That is not a compliance solution. That is an expensive mirror.

> Panta works differently. Every recommendation is shaped by your reality. Every SOP is written for your workflow. Every session is designed for your team. Because generic compliance is not compliance — it's theatre.

**Four principles:**

1. **Practical over theoretical.** SOPs in plain operational language, files that reflect real workflows, recommendations prioritised by real risk.
2. **Skills transfer, not dependency.** Your staff leave every session with knowledge they can apply; your management team can maintain the system independently.
3. **Rooted in South African regulatory reality.** No imported frameworks. We work from the Regulated Norms and Standards, HPCSA Ethical Rules, IPC Guidelines and the OHS Act.
4. **Honest, ethical, confidential.** What we observe stays between us and your practice. No inflated promises, no scope creep, no dependency relationships.

**CTA:** See how we work → `/approach`

#### 6.1.5 Final CTA copy

**H2:** Ready to know exactly where your practice stands?

**Body:** Start with a focused readiness conversation. We'll help you identify the gaps, the priorities and the right next step — without the jargon.

**Primary:** Book a readiness consultation → `/book`

**Secondary:** Call 082 782 4413 → `tel:+27827824413`

#### Home FAQ (optional, if used)

Use the global FAQ set in 8.4. If the home page includes an FAQ, limit it to 5 questions and include `FAQPage` schema.

---

### 6.2 About — `/about`

| Field | Definition |
|---|---|
| **Template** | Editorial |
| **Goal** | Build trust in Panta's team-based expertise, philosophy and track record |
| **Audience** | Prospective clients checking credibility; referral partners; candidates |
| **SEO title** | About Panta Healthcare Solutions — Compliance Advisory |
| **Meta description** | Established in 2022, Panta is a South African healthcare quality partner that brings practical team experience to compliance, training and sustainable improvement. |
| **H1** | Who we are. |
| **Primary CTA** | Explore our approach |
| **Secondary CTA** | Explore our approach |
| **Schema** | `Organization`, `BreadcrumbList` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + lead | Proposed |
| 2 | Story | `EditorialSplit` | See 6.2.1 | Extracted p.5 |
| 3 | The gap | `EditorialSplit` | See 6.2.2 | Extracted p.5 |
| 4 | Team leadership | `TeamFeature` | See 6.2.3 | Proposed team-based copy |
| 5 | Vision & mission | `TwoPanel` | See 6.2.4 | Extracted p.8 |
| 6 | Values | `NumberedFeatureList` | 6 values | Extracted p.9 |
| 7 | Reach & focus | `FocusAreaGrid` | 6 areas | Extracted p.6 |
| 8 | Partnership & support | `EditorialSplit` | Summary + link | Extracted p.22 |
| 9 | CTA band | `CTABand` | Book a consultation | Proposed |

#### 6.2.1 Story copy

**Eyebrow:** Our story

**H2:** Built from the inside, not the sidelines.

**Body:**

> Some organisations exist because someone spotted a market opportunity. Panta Healthcare Solutions exists because someone spent over 30 years inside South Africa's healthcare system — watching, leading, reforming — and reached a point where staying silent about a persistent, structural gap was no longer an option.

> Panta Healthcare Solutions (Panta) was established in May 2022 as a direct response to that reality. Headquartered in Naturena, Johannesburg, Panta is a specialist South African healthcare advisory business delivering expert consulting support across quality assurance, regulatory compliance, patient safety and health systems strengthening — with a focused concentration on healthcare service providers navigating the mounting demands of the South African Regulated Norms and Standards.

> We don't arrive at your practice with a clipboard and a judgment. We arrive as partners — experienced, practical and genuinely invested in seeing your establishment achieve not just certification, but sustainable quality standards that outlast any single inspection cycle.

#### 6.2.2 The gap copy

**Eyebrow:** The gap we exist to close

**H2:** The distance between the standard and the reality.

**Body:**

> The gap is the distance between what South Africa's regulatory frameworks demand of GP practices and specialists — and what most of them are realistically equipped to deliver on their own, without executive support, while simultaneously running a full patient load.

> It is a gap with real consequences. Not just regulatory penalties or failed inspections, but consequences for patients — people who walk through the doors of a GP practice or specialist trusting that the environment is safe, the medicines are managed properly, the staff are trained, and the systems behind the consultation room door are functioning as they should.

> The National Health Insurance Act has arrived, and with it an accreditation reality that will determine which private GP practices are eligible to participate. Compliance is a system, and building a functioning system requires a skill set that nobody trains clinicians to develop. That is the precise space Panta was designed to occupy.

**Pull quote:** “Health quality standards should be non-negotiable.” — Panta conviction line

#### 6.2.3 Team leadership

**Eyebrow:** Leadership

**H2:** Experience from inside the system. Delivered as a team.

**Body:**

> Panta's team draws on practical experience across healthcare quality, clinical governance, accreditation and frontline service delivery. We work alongside your people, bringing different perspectives together to make standards clear and systems practical for everyday use.
>
> We listen, share knowledge and develop solutions together — so the people who use the system can understand it, own it and sustain it.

**Visual:** Use approved team photography. Add named team profiles or individual credentials only after Panta confirms the details and approves publication.

#### 6.2.4 Vision and mission

**Vision**

> A South Africa where every patient, regardless of where they seek care, walks into a safe, compliant and dignified health establishment.

**Mission**

> To transform ordinary GP practices and specialists into inspection-ready, patient-centred quality establishments — through expert guidance, practical implementation and lasting skills transfer.

**Visual:** two full-height panels, one teal and one gold, with a full-bleed photo band between them; ghost spine “Vision & mission”.

#### 6.2.5 Values

| # | Value | Description |
|---|---|---|
| 1 | **Quality, Always** | We hold the standard. No shortcuts, no half-measures. Every practice we touch must be genuinely better — not just inspection-ready on paper. |
| 2 | **Partnership Over Transaction** | We don't consult and disappear. We sit with your team, build with your staff and leave something permanent behind. |
| 3 | **Integrity in Every Room** | From the waiting area to the consultation room — what we recommend, we stand behind. Fully. Professionally. Ethically. |
| 4 | **Patient Safety is Personal** | Every checklist has a human being at the end of it. We never lose sight of that. |
| 5 | **Knowledge Transfers** | A practice that only performs when we're present hasn't grown. Real compliance lives in your people — and we make sure it does. |
| 6 | **Rooted Reality** | We don't import generic frameworks. We work from the ground up — every system, at every moment. |

#### 6.2.6 Reach & focus areas

| Area | Description | Examples |
|---|---|---|
| **Regulatory Compliance** | Registration, assessment and inspection readiness | Practice registration assistance · compliance assessments · inspection files and registers · mock inspections · pre/post-inspection support |
| **Inspection Readiness & NHI Preparation** | Inspection-readiness gap analysis and preparation for future NHI requirements | Applicable-standard gap analysis · policy alignment · prioritised readiness pathways; describe Panta as working towards NHI readiness, not as owning or issuing NHI accreditation |
| **Clinical Governance & Documentation** | SOPs, policies and document control | SOP drafting · governance, clinical and operational policies · audit trail and evidence management |
| **Patient Safety & Infection Prevention** | IPC and patient safety systems | IPC compliance · patient safety assessment · user rights and patient communication |
| **Medicines & Equipment Compliance** | Medicines management and device checks | Medicines advisory · equipment compliance checks · sourcing guidance |
| **Staff Development & Training** | Continuous CPD and customised healthcare-team training | Tailored GP and cross-sector training · QCTO-approved Health and Safety Assistance, OHS Officer and Home-Based Care programmes · HPCSA CPD opportunities · competency development |

#### 6.2.7 Partnership & support summary

**H2:** Partnership over prescription.

**Body:**

> The moment Panta engages with a GP or specialist, the relationship is established on a single, non-negotiable foundation: we are partners, not inspectors. An inspector arrives to measure and leaves with a report. A partner arrives to build and leaves with a transformed practice — and a team that knows how to sustain what was built.

> That is why we don't arrive with pre-packaged solutions designed for someone else's context. We arrive with deep expertise, active listening and a genuine commitment to understanding your environment — your staff, your patient demographics, your physical layout, your operational pressures and your history with compliance.

**CTA:** Read more about how we partner → `/why-panta#partnership`

---

### 6.3 Services hub — `/services`

| Field | Definition |
|---|---|
| **Template** | Hub |
| **Goal** | Help a practice choose the right tier or specialist service without reading seven full pages |
| **Audience** | Healthcare providers and managers comparing options across the sector |
| **SEO title** | Healthcare Compliance Services & Packages — Panta |
| **Meta description** | Three readiness tiers for healthcare providers, plus risk assessment, continuous staff training, quality improvement and occupational health support. |
| **H1** | Services built around where your practice actually is. |
| **Primary CTA** | Find your starting point |
| **Secondary CTA** | Talk to us |
| **Schema** | `BreadcrumbList`, `ItemList` of services, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + lead | Proposed |
| 2 | Intro | `Prose` | Source intro | Extracted p.11 |
| 3 | Tier comparison | `ComparisonTable` | 3 tiers × 8 rows | Extracted p.11–13 |
| 4 | Tier cards | `ServiceTierGrid` | 3 cards | Extracted |
| 5 | Specialist services | `SpecialistServiceGrid` | 3 cards | Extracted p.24–37 |
| 6 | Value-added | `FeatureRow` | Occupational health | Extracted p.14 |
| 7 | How to choose | `QuestionList` | 3 questions | Proposed |
| 8 | FAQ | `FAQAccordion` | 5 questions | Proposed |
| 9 | CTA band | `CTABand` | Book a consultation | Proposed |

#### 6.3.1 Intro copy

> Panta doesn't offer a one-size-fits-all solution. We offer three carefully structured service tiers — each designed to match a specific readiness level, budget reality and compliance urgency. You choose where you enter. We handle the rest.

> If you are not sure which tier fits, start with a readiness conversation. We will tell you honestly where you are and what the next sensible step is — even if that step is not with us.

#### 6.3.2 Tier comparison table

| | **Tier 1 — Basic Readiness** | **Tier 2 — Standard Compliance & Implementation** | **Tier 3 — Comprehensive Inspection & Certification Readiness** |
|---|---|---|---|
| **Best for** | Preparing for inspection; identified gaps; committed to sustained improvement | New or existing GPs/specialists; first assessment; unsure of standing | Full inspection confidence; certification; accreditation at the highest level |
| **Baseline assessment** | ✓ | ✓ | ✓ |
| **Practice registration assistance** | ✓ | — | ✓ |
| **Gap analysis & report** | ✓ | ✓ | ✓ |
| **Priority SOP drafting** | — | ✓ | ✓ |
| **Full policy framework** | — | Alignment of existing policies | Full framework, built or overhauled |
| **IPC & patient safety support** | — | ✓ | ✓ |
| **Equipment & device guidance** | ✓ | Advisory support | Verification checklist |
| **Compliance file packaging** | — | ✓ | ✓ |
| **Staff orientation** | — | ✓ | ✓ |
| **Mock inspection** | — | — | ✓ |
| **Readiness verification** | — | — | ✓ |
| **Post-inspection action plan** | — | — | ✓ |
| **Typical next step** | Tier 2 if implementation is needed | Tier 3 if certification confidence is needed | Maintain with QI and annual review |

**Rules:** use check marks with text alternatives; the table stacks into cards on mobile; do not hide Tier 1 to make Tier 3 look better.

#### 6.3.3 How to choose

**H2:** Three questions to find your starting point.

1. **Where are you now?** If you need an honest baseline, start with Tier 1. If you know the gaps and need them closed, start with Tier 2. If you need certification confidence, start with Tier 3.
2. **What is the urgency?** If an inspection is imminent, say so in your enquiry; we will tell you what is realistically achievable and what is not.
3. **Who will own the work internally?** The strongest engagements have a named practice manager or owner who can make decisions and keep momentum. If that person is not available, we will build the plan around that reality.

**CTA:** Not sure? Book a readiness conversation → `/book`

#### 6.3.4 Services hub FAQ

Use the global FAQ set in 8.4, limited to 5 questions:

1. What is the difference between the three packages?
2. How long does an engagement take?
3. Do you guarantee inspection success?
4. Do you work outside Johannesburg?
5. How do we get started?

### 6.4 Tier 1 — Basic Readiness Package (`/services/basic-readiness`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Convert practices that need an honest baseline and a prioritised plan |
| **Audience** | Practices preparing for inspection, with identified gaps, or at the start of a compliance journey |
| **SEO title** | Basic Readiness Package — Healthcare Compliance — Panta |
| **Meta description** | A structured baseline compliance assessment, inspection-readiness gap analysis and prioritised report for South African healthcare providers. |
| **H1** | Basic Readiness Package |
| **Standfirst** | A clear, evidence-based baseline of where your practice stands — and a prioritised plan for what to fix first. |
| **Primary CTA** | Request a Tier 1 quote |
| **Secondary CTA** | Compare packages |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, best-for chips, CTA | Extracted p.11 |
| 2 | What this package is | `Prose` | See 6.4.1 | Rewrite p.11 |
| 3 | Best suited for | `ChipRow` | 3 bullets | Extracted p.11 |
| 4 | What's included | `GoldPanel` + `CheckList` | 6 items | Extracted p.11 |
| 5 | What you walk away with | `OutcomeGrid` | 5 outcomes | Proposed |
| 6 | How it works | `ProcessSteps` | 4 steps | Proposed |
| 7 | Who it's for / not for | `TwoColumn` | See 6.4.2 | Proposed |
| 8 | FAQ | `FAQAccordion` | 5 questions | Proposed |
| 9 | Related services | `RelatedServices` | Tier 2, Tier 3, Risk Assessment | Proposed |
| 10 | CTA band | `CTABand` | Request a quote | Proposed |

#### 6.4.1 What this package is

> Basic Readiness is where the real work begins. It is structured, deliberate and done with your team — not handed to you on a spreadsheet.
>
> We assess your practice against the Regulated Norms and Standards and accreditation requirements, then give you a clear, risk-ranked picture of the gaps that matter. You leave with an honest baseline, a prioritised report and a practical view of the next step.
>
> **Source correction:** the print profile's Tier 1 page contains a paragraph describing “The Standard Package” and active implementation. That paragraph belongs to Tier 2. This page uses the corrected description above; the client must approve the change.

#### 6.4.2 Who it's for / not for

| Right fit | Not the right fit |
|---|---|
| You need an honest, evidence-based baseline before committing to a larger programme. | You already know the gaps and need full implementation, SOP drafting and staff orientation — choose Tier 2. |
| You are preparing for an inspection and need to know what to fix first. | You need a mock inspection and certification confidence — choose Tier 3. |
| You have identified compliance gaps but need them ranked by urgency and risk. | You need ongoing quality improvement support after certification — start with Tier 3, then QI. |
| You want registration assistance and a clear view of the accreditation requirements. | You want a guarantee of inspection success. We do not offer guarantees. |

#### 6.4.3 What's included

1. **Baseline Compliance Assessment** — a structured review of your practice against current regulatory requirements, including assistance with formal practice registration.
2. **High-Level Certification Readiness Gap Analysis** — where you stand against accreditation requirements, and what stands between you and readiness.
3. **Review of Existing Policies & Procedures** — your current documents checked against the standards that apply to your practice.
4. **Compliance Gap Report** — prioritised, actionable recommendations ranked by urgency and risk, so you know what to fix first.
5. **Equipment & Medical Device Guidance** — advisory guidance on the minimum equipment and devices required for compliance.
6. **Feedback & Planning Session** — a working session with practice management to unpack the findings and chart the next steps.

#### 6.4.4 What you walk away with

- A current compliance baseline.
- A risk-ranked gap report.
- Registration support where required.
- A practical next-step plan.
- A clear view of whether Tier 2 implementation support is needed.

#### 6.4.5 How it works

| Step | Title | Description | Output |
|---|---|---|---|
| 1 | Scoping conversation | A focused conversation about your practice, compliance history, staffing reality and concerns. | Agreed scope and confirmed tier |
| 2 | On-site baseline assessment | A structured review of clinical areas, waiting rooms, pharmacy, decontamination, records and staff competence. | Baseline evidence and observations |
| 3 | Gap analysis & report | Findings categorised as critical, significant or developmental and ranked by risk. | Compliance Gap Report |
| 4 | Feedback & planning session | We unpack the findings with management and agree the next steps. | Prioritised action plan |

#### 6.4.6 Tier 1 FAQ

**How long does it take?**  
Typically 2–3 weeks from scoping to feedback, depending on practice size and how quickly documents are available. **Proposed — confirm.**

**Does it include practice registration assistance?**  
Yes. Assistance with formal practice registration is included in the baseline assessment.

**Will this guarantee that we pass inspection?**  
No. We provide advisory and implementation support. Inspection outcomes remain the responsibility of the practice and the relevant authority.

**Can we upgrade to Tier 2 or Tier 3 later?**  
Yes. The Tier 1 assessment is designed to feed directly into Tier 2 implementation or Tier 3 certification readiness.

**Do you need access to patient records?**  
Only where necessary for evidence and records management. We work within POPIA and your practice's confidentiality policies, and we agree the scope before we start.

---

### 6.5 Tier 2 — Standard Compliance & Implementation Package (`/services/standard-compliance`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Convert practices that need systems built, not just diagnosed |
| **Audience** | Healthcare providers preparing for a first assessment or unsure of their regulatory standing |
| **SEO title** | Standard Compliance & Implementation — Panta |
| **Meta description** | Baseline assessment plus hands-on implementation: priority SOPs, policy alignment, IPC and patient safety support, compliance files and staff orientation. |
| **H1** | Standard Compliance & Implementation Package |
| **Standfirst** | A clear baseline plus hands-on implementation — priority SOPs, policy alignment, IPC and patient safety support, compliance packaging and staff orientation. |
| **Primary CTA** | Request a Tier 2 quote |
| **Secondary CTA** | Compare packages |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, best-for chips, CTA | Extracted p.12 |
| 2 | What this package is | `Prose` | See 6.5.1 | Rewrite p.12 |
| 3 | Best suited for | `ChipRow` | 3 bullets | Extracted p.12 |
| 4 | What's included | `GoldPanel` + `CheckList` | 8 items | Extracted p.12 |
| 5 | What you walk away with | `OutcomeGrid` | 6 outcomes | Proposed |
| 6 | How it works | `ProcessSteps` | 5 steps | Proposed |
| 7 | Who it's for / not for | `TwoColumn` | See 6.5.2 | Proposed |
| 8 | FAQ | `FAQAccordion` | 5 questions | Proposed |
| 9 | Related services | `RelatedServices` | Tier 1, Tier 3, Staff Training | Proposed |
| 10 | CTA band | `CTABand` | Request a quote | Proposed |

#### 6.5.1 What this package is — **source correction**

The print profile's Tier 2 page repeats the Tier 1 paragraph (“The Basic Readiness Package delivers precisely that…”). It also says “This is where clarity begins” and then describes a baseline, while the inclusions describe full implementation. The web copy must resolve this contradiction.

**Proposed replacement copy:**

> Clarity first, then implementation. We establish exactly where your practice stands, then work alongside your team to build the systems that close the gaps.
>
> That means priority SOPs written for your actual workflow, policies aligned to the standards, IPC and patient safety systems strengthened, compliance files packaged for inspection, and staff oriented to own the standard. You are not handed a template folder. You are left with a working system.

> **Client decision required:** confirm that Tier 2 includes implementation (as the inclusions state), not just a baseline. If Tier 2 is intended to be assessment-only, the tier structure must be redesigned.

#### 6.5.2 Who it's for / not for

| Right fit | Not the right fit |
|---|---|
| You are a new or existing GP/specialist preparing for a first compliance assessment. | You only need a baseline and a gap report — choose Tier 1. |
| You know the gaps exist but need someone to build the SOPs, files and systems with your team. | You need a mock inspection and full certification confidence — choose Tier 3. |
| You want staff orientation and practical implementation support, not a document dump. | You want generic templates with no practice-specific customisation. |
| You want a tracked implementation plan with progress reviews. | You want a guarantee of accreditation. We do not offer guarantees. |

#### 6.5.3 What's included

1. **Baseline Compliance & Readiness Assessment** — a full diagnostic starting point.
2. **Drafting & Customisation of Priority SOPs** — IPC, emergency protocols, records management, waste, complaints handling and more, tailored to your practice's actual workflow.
3. **Review & Alignment of Governance, Clinical & Operational Policies** — practice-specific documents, not generic templates.
4. **Infection Prevention & Control (IPC) and Patient Safety Support** — hands-on, site-specific support.
5. **Advisory Support for Equipment & Device Sourcing** — identifying gaps and guiding procurement decisions.
6. **Packaging of Compliance Documentation** — inspection-ready files, registers, mandatory notices, signage and evidence folders.
7. **Staff Orientation & Awareness Sessions** — on requirements, NHI standards and quality expectations.
8. **Implementation Support & Progress Reviews** — structured check-ins to track momentum and close outstanding gaps.

#### 6.5.4 What you walk away with

- Priority SOPs in place and understood by the team.
- An aligned governance, clinical and operational policy framework.
- Stronger IPC and patient safety systems.
- Inspection-ready evidence files and registers.
- Staff who know what is expected and why.
- A tracked implementation plan with outstanding gaps visible.

#### 6.5.5 How it works

| Step | Title | Description | Output |
|---|---|---|---|
| 1 | Scoping & baseline | Confirm the practice context, then assess against the standards. | Baseline report and agreed scope |
| 2 | Prioritise | Rank gaps by risk and agree the implementation sequence. | Prioritised implementation plan |
| 3 | Build | Draft and customise priority SOPs, align policies, strengthen IPC and patient safety. | Practice-specific documents and systems |
| 4 | Package | Assemble inspection-ready files, registers, notices and evidence folders. | Compliance evidence pack |
| 5 | Orient & review | Train staff, then check progress and close outstanding gaps. | Trained staff and progress review |

#### 6.5.6 Tier 2 FAQ

**How long does it take?**  
Typically 6–10 weeks, depending on practice size and scope. **Proposed — confirm.**

**Do you write SOPs from scratch?**  
Yes. Priority SOPs are drafted and customised to your workflow. We do not hand over generic templates.

**Can we add a mock inspection?**  
Yes. A mock inspection is included in Tier 3 and can be added to Tier 2 as a standalone engagement.

**Will our staff need to be available?**  
Yes. Implementation works best when a named practice manager or owner is available for decisions and staff can attend orientation. We build the schedule around clinic hours.

**What happens after the engagement?**  
You keep the systems and evidence. We can continue with QI planning, annual reviews or staff refresher training.

---

### 6.6 Tier 3 — Comprehensive Inspection & Certification Readiness Package (`/services/comprehensive-certification`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Convert practices seeking full inspection confidence and accreditation readiness |
| **Audience** | Practices targeting certification, NHI participation eligibility or the highest level of accreditation readiness |
| **SEO title** | Comprehensive Certification Readiness — Panta |
| **Meta description** | Full compliance implementation, mock inspection, readiness verification and post-inspection sustainability for healthcare providers. |
| **H1** | Comprehensive Inspection & Certification Readiness Package |
| **Standfirst** | Everything in Tiers 1 and 2, plus a full mock inspection, readiness verification and a post-inspection sustainability plan. |
| **Primary CTA** | Request a Tier 3 quote |
| **Secondary CTA** | Compare packages |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, best-for chips, CTA | Extracted p.13 |
| 2 | What this package is | `Prose` | See 6.6.1 | Extracted p.13 |
| 3 | Best suited for | `ChipRow` | 3 bullets | Extracted p.13 |
| 4 | What's included | `GoldPanel` + `CheckList` | 10 items | Extracted p.13 |
| 5 | What you walk away with | `OutcomeGrid` | 8 outcomes | Proposed |
| 6 | How it works | `ProcessSteps` | 6 steps | Extracted p.19–20 |
| 7 | Who it's for / not for | `TwoColumn` | See 6.6.2 | Proposed |
| 8 | FAQ | `FAQAccordion` | 5 questions | Proposed |
| 9 | Related services | `RelatedServices` | QI, Risk Assessment, Staff Training | Proposed |
| 10 | CTA band | `CTABand` | Request a quote | Proposed |

#### 6.6.1 What this package is

> The Comprehensive Package is designed for healthcare providers focused on their compliance standing, future NHI readiness and the quality of care their patients receive every day.
>
> It covers everything in Tiers 1 and 2 and goes significantly further — culminating in a mock inspection, full readiness verification and a post-inspection sustainability plan that ensures the standard doesn't slip the moment we leave. Because achieving certification is one milestone. Maintaining it is the real victory.

#### 6.6.2 Who it's for / not for

| Right fit | Not the right fit |
|---|---|
| You are pursuing certification or accreditation readiness at the highest level. | You only need a baseline — choose Tier 1. |
| You want a full mock inspection under realistic conditions before the real visit. | You need implementation but not certification confidence — choose Tier 2. |
| You want pre-inspection, day-of and post-inspection advisory support. | You want a guarantee of certification. We do not offer guarantees. |
| You want a sustainability plan so the standard holds after the engagement. | You are not ready to make staff and management time available. |

#### 6.6.3 What's included

1. **Comprehensive Readiness Assessment** — a full diagnostic across all practice areas.
2. **Full Drafting & Alignment of All Required SOPs** — every protocol, every area, every regulatory requirement.
3. **Complete Governance, Clinical & Operational Policy Framework** — built from the ground up or fully overhauled.
4. **Equipment & Device Compliance Advisory** — verification checklist against minimum norms and standards.
5. **Full Packaging of Inspection-Ready Files** — registers, signage, evidence folders and mandatory notices; everything an inspector expects to find.
6. **Quality Improvement Plan** — developed and supported for long-term compliance sustainability.
7. **Mock Inspection** — a full simulation conducted by experienced compliance professionals, identifying any final gaps before the real visit.
8. **Readiness Verification** — post-mock confirmation that all systems, documents and staff are inspection-ready.
9. **Pre-Inspection Advisory Support & On-Call Guidance** — expert access in the critical days before your inspection.
10. **Post-Inspection Action Plan** — structured response support regardless of the inspection outcome.

#### 6.6.4 What you walk away with

- A full diagnostic across every practice area.
- A complete SOP and policy framework.
- Equipment and device compliance verified.
- Inspection-ready files, registers and evidence.
- A mock inspection completed and final gaps closed.
- Readiness verified before the real visit.
- A post-inspection action plan.
- A QI plan that keeps the standard alive.

#### 6.6.5 How it works

Use the six-phase methodology from `/approach#methodology`, with the mock inspection and readiness verification highlighted:

| Phase | Focus | Output |
|---|---|---|
| 1 | Initial consultation & scoping | Agreed scope, confirmed tier, project launched |
| 2 | Baseline compliance assessment | Baseline report, compliance score, risk-prioritised recommendations |
| 3 | Gap analysis & implementation planning | Gap analysis report, prioritised plan, confirmed timeline |
| 4 | Implementation & systems development | Implemented SOPs and policies, packaged files, trained staff, QI plan |
| 5 | Mock inspection & readiness verification | Mock inspection report, readiness confirmation, staff preparedness assessment |
| 6 | Post-inspection support & sustainability | Post-inspection action plan, continuous QI plan |

#### 6.6.6 Tier 3 FAQ

**What is a mock inspection?**  
A full, rigorous simulation of the actual inspection — same methodology, same standards, same scrutiny. Files, staff, facility and systems are tested under realistic conditions, and final gaps are identified and closed before the real visit.

**How long does it take?**  
Typically 10–16 weeks, depending on practice size, readiness and document availability. **Proposed — confirm.**

**Is the mock inspection the same as the real inspection?**  
No. It is an independent simulation designed to test readiness. The regulator's inspection remains the authoritative assessment.

**Can you support us on the day of inspection?**  
Pre-inspection and on-call advisory support is included. We do not attend as the practice's representative or interfere with the inspector.

**What if we receive findings?**  
The post-inspection action plan is structured to help you respond, close gaps and maintain the standard, regardless of the outcome.

### 6.7 Risk Assessment (`/services/risk-assessment`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Convert practices that need a clear, current view of where risk lives |
| **Audience** | Practice owners and managers preparing for inspection, accreditation or annual review |
| **SEO title** | Healthcare Risk Assessment — Six Domains — Panta |
| **Meta description** | A six-domain risk assessment for healthcare providers, with a risk register, likelihood × impact ratings and prioritised corrective actions. |
| **H1** | Risk assessment for healthcare practices. |
| **Standfirst** | Every practice carries risk. The question is whether you know where it lives — and whether you have systems to manage it before it manages you. |
| **Primary CTA** | Request a risk assessment |
| **Secondary CTA** | See the six domains |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, CTA | Extracted p.24 |
| 2 | The truth about risk | `EditorialSplit` + `QuotePanel` | See 6.7.1 | Extracted p.24 |
| 3 | Six domains | `DomainAccordion` | 6 domains | Extracted p.24–27 |
| 4 | Risk register | `DataTable` | 8 elements | Extracted p.27 |
| 5 | Rating methodology | `ComparisonTable` + `RiskBadge` | 4 ratings | Extracted p.27 |
| 6 | Why this matters now | `Prose` | See 6.7.3 | Extracted p.28 |
| 7 | Availability | `ThreeCardFeature` | 3 ways to engage | Extracted p.28 |
| 8 | FAQ | `FAQAccordion` | 4 questions | Proposed |
| 9 | Related services | `RelatedServices` | QI, Tier 3, Staff Training | Proposed |
| 10 | CTA band | `CTABand` | Request a risk assessment | Proposed |

#### 6.7.1 The truth about risk

> Here is a truth that doesn't get said enough in healthcare compliance conversations: every GP practice and specialist carries risk. Not because of negligence. Not because of indifference. But because risk is inherent in any environment where human beings receive clinical care, medicines are stored and dispensed, equipment is operated and confidential information is managed — all simultaneously, all day, every day.
>
> The question is never whether risk exists in your practice. The question is whether you know where it lives — and whether you have systems in place to manage it before it manages you.

**Pull quote:**

> “The practices that survive inspections are not the ones with no risks. They are the ones that found them first.”

#### 6.7.2 Six domains

| # | Domain | Intro | Key risk areas | Regulatory alignment |
|---|---|---|---|---|
| 1 | **Clinical & Patient Safety Risk** | The clinical environment is where risk has the highest consequence. This domain examines the systems that protect patients before, during and after a consultation. | Clinical protocols; emergency preparedness; medication errors; consent and communication; clinical SOPs; deteriorating patient response | Regulated Norms & Standards; Ethical Rules; Quality Care Provision Frameworks |
| 2 | **Infection Prevention & Control (IPC) Risk** | IPC sits at the intersection of patient safety and regulatory compliance — and is one of the most rigorously scrutinised areas under the norms and standards. | Hand hygiene; sterilisation and decontamination; medical waste; PPE; environmental cleaning; sharps and needlestick prevention | National IPC Guidelines; Waste Management Regulations; OHS Act |
| 3 | **Medicines Management Risk** | Medicines management is consistently among the highest-risk areas in GP and specialist assessments. The requirements are detailed, the consequences serious, and the operational gaps significant. | Storage conditions; cold chain; Schedule 5 and 6 control; expiry management; reconciliation and dispensing; stock control | Medicines & Related Substances Act; Regulated Norms & Standards; Guidelines and Acts |
| 4 | **Occupational Health & Safety Risk** | Regulated norms place clear, enforceable obligations on every employer. This domain examines the physical and operational environment for hazards that put staff, patients and visitors at risk. | Infrastructure hazards; evacuation and drills; hazardous substances; biological exposure; injury reporting; ergonomics | OHS Act; Hazardous Biological Agents Regulations; Regulated Norms & Standards |
| 5 | **Administrative & Information Governance Risk** | Patient information carries significant legal protection — and the administrative systems governing it carry corresponding obligations. This domain is frequently underestimated. | Record security and access; POPIA compliance; confidentiality; complaints management; retention and destruction; billing integrity | POPIA; Ethical Rules; Regulated Norms & Standards |
| 6 | **Operational & Governance Risk** | The broader operational and governance architecture — leadership, staffing and organisational controls — determines whether quality is sustained or slowly eroded. | Leadership accountability; credentialing; substitute staff; incident reporting; QI monitoring; business continuity | Ethical Rules; Regulated Norms & Standards; Employment Legislation |

**Component note:** use an accordion on mobile and a 2×3 card grid on desktop. Each domain has a teal dot, a number, a title, the intro, the risk list and a regulatory line.

#### 6.7.3 Risk register

The assessment produces a practical risk register with eight fields:

| Element | Description |
|---|---|
| **Risk Identified** | Clear description of the specific hazard or gap |
| **Location / Domain** | Where in the practice the risk resides |
| **Risk Rating** | Critical / High / Medium / Low — based on likelihood and impact |
| **Regulatory Reference** | The specific regulated norm or standard implicated |
| **Recommended Action** | Practical corrective or preventive measure |
| **Responsible Person** | Who in the practice owns the resolution |
| **Target Resolution Date** | Realistic, agreed timeline for closure |
| **Status** | Open / In Progress / Resolved — updated at each review |

#### 6.7.4 Rating methodology

Panta applies a likelihood × impact matrix so critical patient safety and quality risks receive immediate attention while lower-priority developmental risks are managed within a sustainable timeline.

| Rating | Likelihood | Impact | Response required |
|---|---|---|---|
| **Critical** | Likely / Certain | Severe | Immediate corrective action |
| **High** | Possible | Significant | Priority resolution within 30 days |
| **Medium** | Unlikely | Moderate | Planned resolution within 90 days |
| **Low** | Rare | Minor | Monitored and managed ongoing |

**Source correction:** the print table reads “Moderare” — correct to “Moderate”.

#### 6.7.5 Why this matters right now

> Inspection methodology under the regulated norms and standards is explicitly risk-based. Assessors are not simply checking whether documents exist — they are evaluating whether a practice has identified its risks and demonstrated active, evidence-based management of them.
>
> A practice that presents a current, comprehensive risk register during an assessment communicates something powerful: this practice knows itself. It is honest about its vulnerabilities. And it is actively working to address them.
>
> That posture — self-aware, evidence-based, improvement-oriented — is precisely what the standards are designed to reward. It distinguishes practices genuinely committed to quality care from those merely performing compliance when a clipboard arrives.
>
> As accreditation frameworks advance across South Africa's healthcare landscape, risk management documentation will become an increasingly non-negotiable component of any credible quality care evidence portfolio. The practices that build these systems now will not be scrambling to construct them under pressure later.

#### 6.7.6 Availability

| Option | Description | Best for |
|---|---|---|
| **Standalone engagement** | A clear risk picture before committing to a full compliance implementation programme. | Practices that need focus on risk first |
| **Integrated component** | Conducted as part of Phase 2 of the Standard and Comprehensive packages and feeding directly into Phase 3 implementation planning. | Practices already in a package |
| **Annual review service** | Maintains current risk awareness as regulated norms and standards evolve. | Practices that have completed a full engagement |

#### 6.7.7 Risk FAQ

**Is this only for practices preparing for inspection?**  
No. Risk assessment is useful for annual review, board reporting, insurance and quality improvement, even when no inspection is scheduled.

**Do you need access to patient records?**  
Only where necessary to assess information governance and clinical documentation. We agree the scope and work within POPIA and your confidentiality policies.

**Will the risk register tell us exactly what to fix?**  
Yes. Each risk has a recommended action, an owner, a target date and a status, so the register becomes a working management tool rather than a report.

**Can you help us close the risks?**  
Yes. Implementation support is available through Tier 2 and Tier 3, or as a focused follow-up engagement.

---

### 6.8 Staff Training & Development (`/services/staff-training`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Convert practices that need staff competence, evidence and a training culture |
| **Audience** | Practice managers, clinical leads and owners responsible for training and compliance evidence |
| **SEO title** | Healthcare Staff Training & Development — Panta |
| **Meta description** | Compliance training for clinical, administrative, cleaning and management staff: four modules, on-site coaching and a training evidence portfolio. |
| **H1** | Staff training that changes what happens on the floor. |
| **Standfirst** | Quality care is a whole-of-practice commitment. We train every layer of the team — and leave you with the evidence to prove it. |
| **Primary CTA** | Discuss staff training |
| **Secondary CTA** | Explore the modules |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, CTA | Extracted p.29 |
| 2 | Who gets trained | `DataTable` | 5 staff categories | Extracted p.29 |
| 3 | The framework | `Prose` + `IconList` | 4 delivery modes | Extracted p.29 |
| 4 | Modules 1–4 | `TrainingModuleCard` ×4 | See 6.8.2 | Extracted p.30–31 |
| 5 | Training evidence | `CheckList` | 7 items | Extracted p.32 |
| 6 | Ongoing support | `FeatureList` | 4 items | Extracted p.32 |
| 7 | How to engage | `ThreeCardFeature` | Standalone, integrated, annual | Extracted p.32 |
| 8 | FAQ | `FAQAccordion` | 5 questions | Proposed |
| 9 | Related services | `RelatedServices` | QI, Tier 2/3, Risk | Proposed |
| 10 | CTA band | `CTABand` | Discuss training | Proposed |

#### 6.8.1 Intro copy

> Quality care provision is not the exclusive responsibility of the clinician in the consulting room. It is a whole-of-practice commitment — from the receptionist who manages patient flow and confidentiality at the front desk, to the cleaning staff whose IPC practices directly impact infection risk, to the practice manager whose administrative systems underpin every regulatory requirement the practice carries.
>
> Panta designs training that reaches every layer of the practice workforce — because regulated norms and standards hold the entire establishment accountable, not just the practitioner whose name is on the registration certificate.

#### 6.8.2 Staff categories

| Staff category | Description |
|---|---|
| **Clinical Staff** | Clinical protocols, patient safety, medicines management, IPC, emergency response |
| **Administrative Staff** | Patient records, confidentiality, POPIA compliance, complaints handling, consent processes |
| **Support & Cleaning Staff** | IPC fundamentals, waste management, environmental cleaning standards, PPE usage |
| **Practice Management** | Quality governance, staff accountability, incident reporting, regulated norms & standards overview |
| **Substitute & Relief Staff** | Accelerated orientation — practice protocols, safety systems, regulatory essentials |

#### 6.8.3 The Panta Staff Training Framework

> Panta delivers staff training through a structured, multi-modal framework — combining formal instruction, practical demonstration, on-site coaching and competency verification into a coherent programme that produces measurable, lasting results.

| Mode | What it looks like |
|---|---|
| Formal instruction | Short, plain-language sessions with clear learning outcomes |
| Practical demonstration | The task performed in the actual practice environment |
| On-site coaching | Observation, correction and reinforcement during real work |
| Competency verification | Return demonstration and signed sign-off |

#### 6.8.4 Module 1 — Regulated Norms & Standards Orientation

> Every member of staff — clinical and non-clinical — deserves to understand the regulatory environment their practice operates within. Not in abstract policy language, but in plain, practical terms that connect directly to their daily responsibilities.

**Covers:**

- What the regulated norms and standards require of a compliant health establishment.
- How quality care provision standards translate into day-to-day behaviour.
- The role every staff member plays in maintaining compliance, regardless of position.
- What an assessment visit looks like, and how the team contributes to a successful outcome.
- Patient rights — what they are, where they must be displayed, and how staff must uphold them.

**Closing line:** “A practice where every person — from the receptionist to the clinician — understands why the standards exist is a practice where compliance becomes culture rather than performance.”

#### 6.8.5 Module 2 — Infection Prevention & Control (IPC) Training

> IPC training is among the most critical — and most consistently inadequate — areas of staff development in GP and specialist environments. The standards are explicit about IPC requirements. The consequences of failure, for patients and for the practice, are equally explicit.

**Covers:**

- Standard precautions — hand hygiene, PPE selection, usage and disposal.
- Transmission-based precautions — when, why and how.
- Sterilisation and decontamination procedures — step by step, practically demonstrated.
- Environmental cleaning standards — surfaces, equipment, high-touch areas.
- Medical and hazardous waste segregation, packaging, labelling and disposal.
- Sharps management — safe handling, disposal and post-exposure protocol.
- IPC incident reporting — what to report, how and to whom.

**Delivery:** formal instruction + practical on-site demonstration + return demonstration by staff + competency sign-off.

#### 6.8.6 Module 3 — Medicines Management Training

> Medicines management is one of the highest-risk operational areas in any healthcare practice — and one of the areas most frequently cited in compliance gap findings.

**Covers:**

- Safe storage of medicines — conditions, security, organisation, temperature monitoring.
- Cold chain management — maintaining integrity from receipt to administration.
- Schedule classification — understanding and applying scheduling requirements.
- Controlled substance management — registers, reconciliation, accountability.
- Expiry management — identification, quarantine and disposal procedures.
- Dispensing accuracy — verification processes and error prevention.
- Medicine disposal — regulatory requirements and environmental considerations.

**Delivery:** formal instruction + medicines store walk-through + practical demonstration + documented competency assessment.

#### 6.8.7 Module 4 — Patient Safety & Rights Training

> Patient safety training equips every member of staff to recognise, respond to and report safety risks — building a culture where patient wellbeing is everyone's active responsibility, not a passive aspiration.

**Covers:**

- Patient identification and verification procedures.
- Consent — informed consent processes, documentation and communication.
- Patient rights — the full framework, practically explained and displayed.
- Recognising and responding to a deteriorating patient.
- Incident and adverse event identification and reporting.
- Complaints management — receiving, recording, escalating and resolving.
- Confidentiality and information governance — what staff must and must not do.

**Delivery:** case-based learning + scenario discussions + role-play for complaints and consent + documented acknowledgement.

#### 6.8.8 Training evidence portfolio

Every engagement produces a complete portfolio:

- Signed attendance registers for every session.
- Training content outlines and session records.
- Individual competency assessment records.
- Staff policy acknowledgement documentation.
- Training needs analysis — baseline and post-training.
- Training plan — a scheduled forward programme for ongoing development.
- IPC and emergency competency sign-off sheets.

#### 6.8.9 Ongoing support

> A single training intervention — however well designed and delivered — is not sufficient to sustain quality care provision over time. Staff turnover. Regulations evolve. New risks emerge. Complacency, left unchecked, is the quiet enemy of every compliance system ever built.

Panta supports practices beyond the initial engagement through:

- **Annual Training Reviews** — refresher sessions aligned to changes in the standards.
- **New Staff Orientation Support** — every new team member is brought into the quality culture from day one.
- **Ad Hoc Training Support** — targeted sessions triggered by incidents, assessment findings or knowledge gaps.
- **Training Plan Development** — a structured 12-month forward training calendar that keeps the programme active and evidenced.

#### 6.8.10 How to engage

| Option | Description | Best for |
|---|---|---|
| **Standalone engagement** | For practices with specific training gaps or an upcoming assessment visit. | Focused training needs |
| **Integrated component** | Included in the Standard and Comprehensive packages. | Practices already implementing |
| **Ongoing annual programme** | For practices committed to sustaining and strengthening their quality culture. | Long-term capability |

#### 6.8.11 Training FAQ

**Do you train non-clinical staff?**  
Yes. Reception, cleaning, administrative and relief staff are part of the whole-of-practice system and are included in the framework.

**Is training on-site or online?**  
Practical modules are delivered on-site. Theory can be delivered on-site or online, depending on the practice. **Proposed — confirm delivery options.**

**Do staff receive certificates?**  
Staff receive attendance and competency records. Certificate wording and accreditation must be confirmed before publication.

**How long does a module take?**  
Most modules run 2–4 hours, depending on the team size and the practical demonstration. A full programme is usually spread over several weeks. **Proposed — confirm.**

**Can you train new staff after the engagement?**  
Yes. New staff orientation support and annual refreshers are available.

### 6.9 Quality Improvement Planning (`/services/quality-improvement`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Convert practices that need documented, sustained quality improvement |
| **Audience** | Practice owners and managers preparing for accreditation, responding to findings, or building a quality culture |
| **SEO title** | Quality Improvement Planning for Healthcare — Panta |
| **Meta description** | A four-pillar quality improvement planning service for healthcare providers: assess, plan, implement and monitor, review and embed. |
| **H1** | Quality improvement that outlasts the inspection. |
| **Standfirst** | A living Quality Improvement Plan is more than a compliance document. It is how a practice proves it knows itself — and keeps raising its own bar. |
| **Primary CTA** | Build your QI plan |
| **Secondary CTA** | See the four pillars |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, CTA | Extracted p.33 |
| 2 | Why QI matters | `EditorialSplit` | See 6.9.1 | Extracted p.33 |
| 3 | Four pillars | `QIPillarGrid` ×4 | See 6.9.2 | Extracted p.33–36 |
| 4 | QI plan elements | `DataTable` | 8 elements | Extracted p.34 |
| 5 | How to engage | `ComparisonTable` | 4 options | Extracted p.37 |
| 6 | Connecting the three pillars | `ComparisonTable` + `QuotePanel` | Risk, training, QI | Extracted p.37 |
| 7 | QI plan document contents | `CheckList` | 8 items | Extracted p.36 |
| 8 | FAQ | `FAQAccordion` | 4 questions | Proposed |
| 9 | Related services | `RelatedServices` | Risk, Training, Tier 3 | Proposed |
| 10 | CTA band | `CTABand` | Build your QI plan | Proposed |

#### 6.9.1 Why QI matters

> Regulated norms and standards explicitly require health establishments to demonstrate active, documented quality improvement activity. A practice that presents a current, functioning Quality Improvement Plan during an assessment is not merely meeting a requirement — it is demonstrating the kind of institutional self-awareness and continuous improvement culture that distinguishes genuinely excellent establishments from those that merely survive regulatory scrutiny.
>
> Our framework is built on four interdependent pillars.

#### 6.9.2 The four pillars

**Pillar 1 — Assess**

> Every Quality Improvement Plan begins with a clear, evidence-based picture of current performance. This is not a theoretical exercise — it is a structured assessment of actual practice performance against the regulated norms and standards across every operational domain.

Assessment activities include:

- Baseline compliance assessment findings — the primary performance benchmark.
- Risk register review — identifying which risks require improvement interventions.
- Staff competency assessment outcomes — where are the human capability gaps?
- Patient safety incident and complaint review — what is the practice's lived quality experience?
- Previous assessment findings — outstanding recommendations and their current status.
- Regulatory updates — have changes created new gaps?

**Output:** a clear, current performance baseline — the honest starting point from which all improvement is measured.

**Pillar 2 — Plan**

> The assessment findings feed directly into the Quality Improvement Plan — a structured document that translates performance gaps into targeted, time-bound improvement objectives with clear ownership, measurable indicators and realistic implementation timelines.

| Element | Description |
|---|---|
| **Improvement Objective** | What specific quality gap or risk is being addressed |
| **Performance Indicator** | How improvement will be measured — quantifiable where possible |
| **Planned Intervention** | The specific action, system change or training activity |
| **Responsible Person** | Who owns the implementation — named, accountable |
| **Target Date** | Realistic, agreed completion timeline |
| **Resources Required** | Time, materials, expertise, budget |
| **Baseline Status** | Where the practice starts |
| **Target Status** | Where the practice needs to reach |

The plan is prioritised using the same risk-rating framework as the Risk Assessment — critical quality care gaps receive immediate attention, while developmental improvements are managed within a sustainable timeline.

**Pillar 3 — Implement & Monitor**

> Implementation is where most quality improvement initiatives either gain momentum or lose it. The difference is whether someone is actively monitoring progress — holding the plan accountable, celebrating milestones and addressing delays before they become derailments.

Implementation support includes:

- On-site and remote guidance for complex interventions.
- Staff coaching during systems changes and new protocol adoption.
- Escalation support when obstacles arise.
- Linkage between QI activities and the staff training programme, so human capability keeps pace with system improvements.

Progress monitoring includes:

- Scheduled Quality Improvement Review Meetings — structured, logged and action-tracked.
- Monthly progress reporting against each objective.
- Traffic-light status updates: 🟢 On Track · 🟡 At Risk · 🔴 Off Track.
- Escalation protocols for objectives that fall behind.
- Documentation of completed interventions and verified outcomes.

**Pillar 4 — Review & Embed**

> The final pillar addresses the most common failure point in any quality improvement programme: the moment when external support ends and the practice is left to sustain the gains independently.

> This is where many compliance investments unravel. Systems built under external supervision revert to old habits. Documents that were once actively used become filing cabinet residents. Staff who were trained begin to drift back to familiar, non-compliant practices.
>
> Panta prevents this — not by staying indefinitely, but by embedding improvement into the governance architecture of the practice itself before the engagement concludes.

Embedding activities include:

- **Quality Champion Development** — identifying and equipping an internal staff member to own ongoing quality improvement monitoring.
- **Quality Governance Calendar** — a structured 12-month schedule of quality reviews, training refreshers, risk register updates and compliance checkpoints.
- **Internal Audit Toolkit** — a simple self-assessment tool for regular internal compliance checks.
- **Incident & Improvement Reporting System** — a functioning process for staff to report concerns, incidents and suggestions.
- **Continuous Improvement Culture Building** — structured conversations with leadership about quality as an ongoing operational commitment.

#### 6.9.3 QI plan document contents

- Practice profile and current compliance baseline summary.
- Prioritised improvement objectives — full details per objective.
- Implementation timeline — visual Gantt-style planning calendar.
- Progress tracking matrix — updated at each review cycle.
- Completed intervention records — evidence of improvements achieved.
- Outstanding findings register — transparent tracking of unresolved items.
- Quality governance calendar — forward schedule of improvement activities.
- Sign-off and accountability register — named responsible persons per objective.

#### 6.9.4 How to engage

| Option | Description | Best suited for |
|---|---|---|
| **Full QI Programme** | Complete four-pillar engagement — Assess, Plan, Implement, Embed. | Practices completing Standard or Comprehensive packages |
| **QI Plan Development** | Structured QI Plan drafted and handed over with implementation guidance. | Practices with internal capacity to implement independently |
| **QI Review and Refresh** | Review and update of an existing QI Plan against current standards. | Practices with an existing plan requiring independent review |
| **Annual QI Cycle Support** | Ongoing annual planning, monitoring and review partnership. | Practices committed to continuous quality improvement |

#### 6.9.5 Connecting the three pillars

| Service | What it does | When it is missing |
|---|---|---|
| **Risk Assessment** | Identifies where vulnerability lives | Improvement is guesswork |
| **Staff Training** | Builds the human capability to deliver quality | Systems have no one to operate them |
| **Quality Improvement Planning** | Drives systematic, sustained improvement | Gains made are quietly lost |

**Pull quote:**

> “Risk Assessment tells you where the gaps are. Staff Training builds the people to close them. Quality Improvement Planning ensures they stay closed — and that the practice keeps raising its own bar.”

**Closing paragraph:**

> Together, these three services form the complete Panta Healthcare Solutions quality assurance offering — a coherent, integrated system for building and sustaining the kind of GP practice that South Africa's regulated norms and standards were always designed to produce.

#### 6.9.6 QI FAQ

**Is a QI Plan a regulatory requirement?**  
Yes. Regulated norms and standards require health establishments to demonstrate active, documented quality improvement activity. The plan is evidence of that activity.

**Do we need a QI Plan if we are not preparing for accreditation?**  
Yes. A QI Plan helps you manage risk, improve patient safety and show a functioning quality culture, regardless of an upcoming inspection.

**Can you review our existing plan?**  
Yes. The QI Review and Refresh option reviews an existing plan against current standards and updates it.

**How often should the plan be reviewed?**  
At least quarterly, with a formal annual review. The governance calendar sets the rhythm.

---

### 6.10 Occupational Health & Safety (`/services/occupational-health`)

| Field | Definition |
|---|---|
| **Template** | Service detail |
| **Goal** | Capture occupational health demand and present it as a value-added service |
| **Audience** | Employers, practice owners and healthcare groups needing medicals, fitness certificates and OHS training |
| **SEO title** | Occupational Health & Safety Services — Panta |
| **Meta description** | Occupational health medicals, audiology, spirometry, drug and HIV testing, fitness certification and OHS training for South African workplaces. |
| **H1** | Occupational health and safety, without the runaround. |
| **Standfirst** | Medicals, fitness certificates and practical OHS training — delivered with the same standard of care we bring to compliance. |
| **Primary CTA** | Request an OHS quote |
| **Secondary CTA** | Talk to us |
| **Schema** | `Service`, `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `ServiceHero` | H1, standfirst, CTA | Proposed |
| 2 | What we offer | `Prose` | See 6.10.1 | Extracted p.14 |
| 3 | Medical assessments | `CheckList` | 6 items | Extracted p.14 |
| 4 | Training included | `CheckList` | 3 items | Extracted p.14 |
| 5 | How it works | `ProcessSteps` | 4 steps | Proposed |
| 6 | FAQ | `FAQAccordion` | 4 questions | Proposed |
| 7 | Related services | `RelatedServices` | Risk Assessment, Staff Training | Proposed |
| 8 | CTA band | `CTABand` | Request a quote | Proposed |

#### 6.10.1 What we offer

> Occupational health is part of a safe, compliant workplace. Panta offers practical occupational health and safety support for employers and healthcare practices — from pre-employment and periodic medicals to fitness certification and OHS training.
>
> The service is available as a standalone offering or as an add-on to a compliance engagement.

#### 6.10.2 Medical assessments

- Physical examination, including vision screening.
- Audiology.
- Spirometry.
- Drug tests.
- HIV tests.
- Issuing of fitness certificates.

#### 6.10.3 Training included

- First Aid.
- Health & Safety training.
- Quality Assurance.

#### 6.10.4 How it works

| Step | Title | Description |
|---|---|---|
| 1 | Enquiry | Tell us about your workforce, site and regulatory requirements. |
| 2 | Scope & quote | We agree the medicals, tests and training required, and provide a quote. |
| 3 | Delivery | Assessments and training are scheduled on-site or at an agreed venue. |
| 4 | Records & certificates | You receive the records and fitness certification required for your files. |

#### 6.10.5 OHS FAQ

**Do you provide medicals on-site?**  
On-site delivery can be arranged depending on location and workforce size. **Confirm** the operating model.

**Are the medicals pre-employment, periodic or exit?**  
All three can be scoped. Tell us the roles and exposure risks so we can recommend the right protocol.

**Is HIV testing confidential?**  
Yes. Testing follows consent, confidentiality and POPIA requirements. Results are handled by the relevant medical professional.

**Can this be added to a compliance package?**  
Yes. Occupational health can be added to a Tier 2 or Tier 3 engagement, or delivered standalone.

### 6.11 Our Approach — `/approach`

| Field | Definition |
|---|---|
| **Template** | Editorial |
| **Goal** | Explain the philosophy and methodology that make Panta different |
| **Audience** | Prospects comparing advisers; clients who want to understand the process |
| **SEO title** | Our Approach & Six-Phase Methodology — Panta |
| **Meta description** | Practical, inspection-focused compliance support rooted in South African regulatory reality — with skills transfer and a six-phase methodology. |
| **H1** | We build from the inside. |
| **Standfirst** | Most compliance firms hand you a gap report and disappear. Panta was built on a different philosophy — one shaped by 30 years inside South Africa's most demanding healthcare environments. |
| **Primary CTA** | Book a consultation |
| **Secondary CTA** | See the packages |
| **Schema** | `BreadcrumbList`, `Service` (methodology as a service), `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + standfirst | Extracted p.16 |
| 2 | The expensive mirror | `EditorialSplit` | See 6.11.1 | Extracted p.16 |
| 3 | Practical over theoretical | `FeatureBlock` | See 6.11.2 | Extracted p.16 |
| 4 | Skills transfer | `FeatureBlock` | See 6.11.3 | Extracted p.17 |
| 5 | Rooted in SA reality | `FeatureBlock` | See 6.11.4 | Extracted p.17 |
| 6 | Honest, ethical, confidential | `FeatureBlock` | See 6.11.5 | Extracted p.18 |
| 7 | Methodology | `ProcessRail` | 6 phases | Extracted p.19–20 |
| 8 | Outputs summary | `DataTable` | Phase → output | Extracted |
| 9 | CTA band | `CTABand` | Book a consultation | Proposed |

#### 6.11.1 The expensive mirror

> “We don't consult from a distance. We build from the inside.”
>
> Here's something most compliance firms won't admit openly: a gap report, on its own, changes nothing. It documents the problem. It names the risk. It quantifies the distance between where a practice is and where it needs to be. And then — in far too many engagements — it gets filed away, half-understood and fully overwhelming, while the practice continues to operate exactly as it did before the consultant arrived. That is not a compliance solution. That is an expensive mirror.
>
> Panta was built on a fundamentally different philosophy — one developed not in a consulting business, but over 30 years of working inside South Africa's most demanding healthcare environments, from frontline clinical service to the highest levels of provincial quality governance.

#### 6.11.2 Practical over theoretical

> At Panta, we build the bridge — practically, deliberately, always with one foot in the regulatory framework and the other firmly on the ground of your day-to-day practice.

This means:

- SOPs written in plain, operational language — not regulatory jargon nobody reads twice.
- Compliance files packaged to reflect actual practice workflows — not idealised systems that collapse under real-world pressure.
- Staff orientation grounded in what people actually encounter — not abstract policy recitations delivered to a room of people checking their phones.
- Recommendations prioritised by real risk — so your team knows exactly what to fix first, and why, without being paralysed by an overwhelming list.

#### 6.11.3 Skills transfer as a core commitment

> Every phase of every engagement is designed with one long-term objective: to build the internal capacity of your practice team so that the quality standards we establish together become self-sustaining habits, not borrowed systems that unravel the moment external support is withdrawn.

This means:

- Staff leave every orientation session with knowledge they can actually apply — not just certificates to file.
- SOPs are explained, not just handed over — because a procedure nobody understands is a procedure nobody follows.
- Practice management is equipped to monitor, maintain and continuously improve compliance systems independently.
- The quality culture we help establish belongs to your practice — permanently.

> A practice that achieves certification while we are present and loses it six months after we leave has not achieved compliance. It has achieved performance. Panta Healthcare Solutions is in the business of building the real thing.

#### 6.11.4 Rooted in South African regulatory reality

> There is no shortage of generic healthcare compliance frameworks available globally. Many are well-constructed, evidence-based and entirely unsuitable for a GP or specialist practice navigating South Africa's specific regulatory terrain.
>
> The Regulated Norms and Standards are not interchangeable with international quality frameworks. The accreditation requirements are uniquely South African in their design, priorities and implementation challenges. The HPCSA Ethical Rules, the IPC Guidelines, the Occupational Health and Safety Act — these are the lived regulatory reality of every practice we work with.
>
> Panta does not adapt foreign frameworks to fit local conditions. We work from the source — drawing on our director's direct, senior-level experience implementing these standards across Gauteng's public health system — and apply that knowledge with surgical precision to the private healthcare service provider's environment.
>
> When we tell a practice what inspectors will look for, we know. Not from a handbook. From experience at the highest levels of the system that produces those inspectors. That is a different kind of authority. And for a practice preparing for certification, it makes a material difference.

#### 6.11.5 Honest, ethical, confidential

> Healthcare practices carry sensitive information — about patients, about staff, about operational vulnerabilities that no practice would want made public. Panta treats every engagement with the professional confidentiality that this environment demands.
>
> What we observe stays between us and your practice. What we recommend is grounded in ethics, not expediency. And what we commit to, we deliver. No inflated promises. No scope creep disguised as added value. No dependency relationships engineered to keep the billing going.
>
> Just honest, expert, professional support — for as long as your practice genuinely needs it, and not a day longer.

#### 6.11.6 Methodology

**Eyebrow:** Our methodology

**H2:** Six phases. One destination.

**Intro:** “Compliance doesn't happen in a single conversation. It is built — deliberately and sequentially — through a structured process designed to take your practice from wherever it currently stands to a position of genuine, sustainable quality.”

| Phase | Title | Description | Output |
|---|---|---|---|
| 1 | **Initial Consultation & Scoping** | A focused conversation, not a clipboard. We establish your full operational context, compliance history, staffing reality and most pressing concerns before a single assessment tool is deployed. | Agreed scope · Confirmed service tier · Project launched |
| 2 | **Baseline Compliance Assessment** | A thorough, no-filter diagnostic across every corner of your practice — clinical areas, waiting rooms, pharmacy, decontamination, records management and staff competence — applied against the Regulated Norms & Standards, Ethical Rules, IPC Guidelines and Acts. | Baseline Assessment Report · Aligned compliance score · Risk-prioritised recommendations |
| 3 | **Gap Analysis & Implementation Planning** | Every gap is categorised — critical, significant or developmental — and sequenced into a clear, realistic implementation plan. A dedicated management planning session unpacks the findings and confirms the project timeline. | Gap Analysis Report · Prioritised Implementation Plan · Confirmed timeline |
| 4 | **Implementation & Systems Development** | On-site, alongside your team. SOPs drafted for your specific workflows. Compliance files packaged. IPC and patient safety systems strengthened. Staff oriented, coached and equipped to own the standard. Quality Improvement Plan developed and tracked. | Implemented SOPs & policies · Packaged compliance files · Trained staff · QI Plan |
| 5 | **Mock Inspection & Readiness Verification** | A full, rigorous simulation of the actual inspection — same methodology, same standards, same scrutiny. Files, staff, facility and systems tested under realistic conditions. Final gaps identified and closed before the real visit. | Mock Inspection Report · Readiness confirmation · Staff preparedness assessment |
| 6 | **Post-Inspection Support & Sustainability** | The engagement doesn't end at certification. Whether your practice achieves full compliance or receives findings requiring corrective action, a structured post-inspection plan ensures the work holds, the standard is maintained and your team is never left navigating the aftermath alone. | Post-Inspection Action Plan · Continuous Quality Improvement Plan |

**Source correction:** the print profile repeats Phase 1's output under Phase 3. This page uses the corrected Phase 3 output above.

---

### 6.12 Why Panta — `/why-panta`

| Field | Definition |
|---|---|
| **Template** | Editorial |
| **Goal** | Convert prospects who are comparing advisers and need proof of difference |
| **Audience** | Practice owners and managers shortlisting compliance partners |
| **SEO title** | Why Choose Panta Healthcare Solutions — Compliance Advisory |
| **Meta description** | Practical systems, continuous training and ongoing support to help healthcare providers sustain quality care across South Africa. |
| **H1** | We prepare healthcare providers to sustain quality healthcare. |
| **Standfirst** | Panta empowers healthcare teams with customer-focused systems, continuous training and support to sustain quality care. |
| **Primary CTA** | Book a consultation |
| **Secondary CTA** | Read our approach |
| **Schema** | `BreadcrumbList`, `FAQPage` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + standfirst | Extracted p.21 |
| 2 | Five reasons | `NumberedFeatureList` | See 6.12.1 | Extracted p.21 |
| 3 | Partnership over prescription | `EditorialSplit` | See 6.12.2 | Extracted p.22 |
| 4 | Inspector vs partner | `ComparisonTable` | See 6.12.3 | Proposed from p.22 |
| 5 | Proof strip | `StatBand` | 5 stats | Extracted |
| 6 | Testimonials | `TestimonialPanel` | Invite client feedback; publish only with written permission | No approved quotes supplied |
| 7 | CTA band | `CTABand` | Book a consultation | Proposed |

#### 6.12.1 Five reasons

1. **Practical Solutions. Not Theory.**
   Over three decades of on-the-ground healthcare experience produces a particular kind of consulting. We build site-specific systems that function under real-world operational pressure — not idealised frameworks that collapse the moment we leave.

2. **We Build Capacity. Not Dependency.**
   Every engagement is structured around skills transfer as a core deliverable. By the time we conclude, your staff own the systems. Your management team maintains the standard independently. Your practice keeps its quality culture — permanently.

3. **End-to-End. Nothing Left to Chance.**
   From initial scoping through to post-inspection sustainability — one expert team walks the full distance with your practice. No handoffs. No disappearing acts. Complete support before, during and after your inspection cycle.

4. **Built for South African Healthcare Reality.**
   We work exclusively within the South African regulatory context. No adaptation from foreign frameworks. No translation required. Just deep, current, authoritative knowledge of the standards your practice will actually be measured against.

5. **Integrity, Without Exception.**
   What we observe stays confidential. What we recommend is grounded in evidence — not in inflating scope to extend an engagement. What we promise, we deliver. No surprises. No compromises.

#### 6.12.2 Partnership over prescription

> The moment Panta engages with a healthcare provider, the relationship is established on a single, non-negotiable foundation: we are partners, not inspectors. That distinction matters more than it might initially seem.
>
> An inspector arrives to measure. A partner arrives to build. An inspector leaves with a report. A partner leaves with a transformed practice — and a team that knows how to sustain what was built long after the engagement ends.
>
> This means we do not arrive with pre-packaged solutions designed for someone else's context. We arrive with deep expertise, active listening and a genuine commitment to understanding your specific environment — your staff, your patient demographics, your physical layout, your operational pressures and your history with compliance.
>
> Every recommendation we make is shaped by your reality. Every document we draft is written for your practice. Every session we run is designed for your team. Because generic compliance is not compliance — it's theatre.

**What “partnership” actually means here**

> The word gets used a lot in consulting. It means very little when a consulting business drops a 200-page gap report on your desk and disappears.
>
> At Panta, partnership means something specific and something earned:
>
> - We sit with your staff, not above them.
> - The SOPs we draft are your SOPs — built around your actual workflow, not copied from a generic template.
> - When we identify a gap in your medicines management or IPC protocols, we don't just flag it — we work alongside you to close it.
> - Skills transfer is non-negotiable. A practice that only achieves compliance while a consultant is present hasn't achieved compliance at all — it has achieved performance.
> - The relationship doesn't end when the inspection passes. Quality is not an event; it is a discipline. We support practices before, during and after the inspection cycle.

#### 6.12.3 Inspector vs partner

| | **Inspector** | **Panta partner** |
|---|---|---|
| **Arrives to** | Measure | Build |
| **Leaves with** | A report | A transformed practice and a team that can sustain it |
| **Works from** | A checklist | Your reality — staff, patients, layout, pressures, history |
| **Documents** | Generic findings | Practice-specific SOPs and evidence |
| **Engagement ends** | At the inspection | Before, during and after the inspection cycle |
| **Success looks like** | Compliance on the day | Quality that holds |

#### 6.12.4 Proof strip

- **30+ years** of healthcare quality leadership.
- **3** service tiers.
- **6** risk domains.
- **6** methodology phases.
- **4** QI pillars.

**Rule:** use only the numbers that are substantiated. The profile supports 30+ years, three tiers, six risk domains, six phases and four QI pillars.

---

### 6.13 Insights — `/insights`

| Field | Definition |
|---|---|
| **Template** | Hub |
| **Goal** | Earn organic traffic, demonstrate expertise and support service pages |
| **Audience** | Practice owners and managers searching regulatory questions |
| **SEO title** | Insights for Inspection-Ready Practices — Panta |
| **Meta description** | Practical guidance on NHI accreditation, inspection readiness, risk registers, staff training and quality improvement for South African practices. |
| **H1** | Insights for inspection-ready practices. |
| **Standfirst** | Practical guidance on the regulatory questions practices are actually asking — written in plain language, grounded in South African reality. |
| **Primary CTA** | Book a readiness consultation |
| **Schema** | `Blog`, `BreadcrumbList`, `ItemList` |

#### 6.13.1 Index page sections

| # | Section | Component | Content |
|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + standfirst |
| 2 | Featured article | `FeaturedArticle` | First published article |
| 3 | Article grid | `ArticleGrid` | 6 articles, 3-up |
| 4 | Topic filter | `FilterBar` | Only when 9+ articles |
| 5 | CTA band | `CTABand` | Book a consultation |

#### 6.13.2 Article template

| # | Section | Component | Content |
|---|---|---|---|
| 1 | Breadcrumbs | `Breadcrumbs` | Home / Insights / Article |
| 2 | Article header | `ArticleHeader` | Category, H1, standfirst, author/date, reading time |
| 3 | Featured image | `ResponsiveImage` | Optional; caption |
| 4 | Table of contents | `TableOfContents` | If 4+ H2s |
| 5 | Body | `Prose` | H2/H3, lists, quotes, tables |
| 6 | Key takeaways | `KeyTakeaways` | 3–5 bullets |
| 7 | Author box | `AuthorBox` | If a real author |
| 8 | Related articles | `ArticleGrid` | 3 cards |
| 9 | CTA band | `CTABand` | Contextual service CTA |

#### 6.13.3 Article briefs (first six)

| # | Working title | Target query | Intent | Outline | Internal links |
|---|---|---|---|---|---|
| 1 | NHI readiness: what healthcare providers need to know | “NHI readiness healthcare provider” | Informational | What the NHI Act changes · who is eligible · what accreditation requires · the evidence gap · an inspection-readiness checklist · how Panta helps providers prepare | Services, Tier 2, Tier 3, Risk Assessment |
| 2 | The inspection-readiness checklist every practice should keep current | “practice inspection checklist South Africa” | Informational | Registration · governance · clinical protocols · IPC · medicines · records · staff · equipment · evidence files · mock inspection | Tier 1, Tier 2, Tier 3 |
| 3 | How to build a risk register for your medical practice | “healthcare risk register” | Informational | Why risk-based inspections · the six domains · likelihood × impact · the eight register fields · review rhythm · common mistakes | Risk Assessment, QI |
| 4 | What a Quality Improvement Plan should contain (and why inspectors ask for it) | “quality improvement plan healthcare” | Informational | The regulatory requirement · four pillars · plan elements · evidence of progress · governance calendar · embedding the culture | QI, Tier 3 |
| 5 | Staff training evidence: the documentation inspectors expect | “healthcare staff training compliance” | Informational | Who must be trained · attendance registers · competency sign-off · policy acknowledgement · training needs analysis · the 12-month plan | Staff Training, Tier 2 |
| 6 | Medicines management: the six gaps we see most often | “medicines management compliance” | Informational | Storage · cold chain · Schedule 5/6 · expiry · reconciliation · stock control · what good looks like | Risk Assessment, Tier 2 |

**Rules:** each article is 1,200–1,800 words, reviewed by a subject expert, with a plain-language summary at the top. Do not publish medical or legal advice; link to the relevant regulator and advise readers to confirm current requirements.

### 6.14 Contact — `/contact`

| Field | Definition |
|---|---|
| **Template** | Contact |
| **Goal** | Make it easy to ask a question, request a quote or book a conversation |
| **Audience** | Anyone ready to talk, or unsure which service fits |
| **SEO title** | Contact Panta Healthcare Solutions — Johannesburg |
| **Meta description** | Contact Panta Healthcare Solutions in Naturena, Johannesburg. Call 082 782 4413, email pantahealthcaresolutions@gmail.com or send an enquiry. |
| **H1** | Let's talk about where your service stands. |
| **Standfirst** | Tell us a little about your healthcare service and what you need. We'll respond with a clear next step — not a sales pitch. |
| **Primary CTA** | Send an enquiry |
| **Schema** | `ContactPage`, `LocalBusiness` / `ProfessionalService`, `BreadcrumbList` |

#### Sections

| # | Section | Component | Content | Source / status |
|---|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + standfirst | Proposed |
| 2 | Contact + form | `ContactLayout` | Details + form | Extracted p.38; form Proposed |
| 3 | What happens next | `StepList` | 3 steps | Proposed |
| 4 | Map | `MapEmbed` | Naturena, Johannesburg | **Confirm** exact pin |
| 5 | Contact strip | `ContactStrip` | Phone, email, address | Extracted |

#### 6.14.1 Contact details

| Channel | Value | Link |
|---|---|---|
| Phone | 082 782 4413 | `tel:+27827824413` |
| Phone | 063 685 9226 | `tel:+27636859226` |
| Email | pantahealthcaresolutions@gmail.com | `mailto:pantahealthcaresolutions@gmail.com` |
| Website | www.pantahealthcare.co.za | `https://www.pantahealthcare.co.za` |
| Address | 55 Marguerite Crescent, Naturena, Johannesburg, Gauteng | Map link |
| Hours | **Confirm** — proposed Monday–Friday, 08:00–17:00 | — |

#### 6.14.2 Enquiry form fields

| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | text | Yes | `autocomplete="name"` |
| Practice name | text | Yes | `autocomplete="organization"` |
| Your role | text / select | Yes | Owner, practice manager, clinician, other |
| Work email | email | Yes | `autocomplete="email"` |
| Contact number | tel | Yes | `autocomplete="tel"` |
| What do you need help with? | select | Yes | Tier 1, Tier 2, Tier 3, Risk, Training, QI, OHS, not sure |
| Tell us about your practice | textarea | No | Max 600 characters |
| Consent | checkbox | Yes | Unchecked by default; link to privacy policy |
| Submit | button | — | “Send enquiry” |

**Rules:** single column; 560px max; labels visible; no placeholder-only fields; honeypot field hidden from users; success replaces the form and announces with `role="status"`.

### 6.15 Service feedback — `/survey`

| Field | Definition |
|---|---|
| **Template** | Feedback form |
| **Goal** | Gather post-service feedback on overall experience, customer care and training relevance |
| **Audience** | Healthcare providers and staff who have received Panta services |
| **SEO title** | Service Feedback — Panta Healthcare Solutions |
| **Primary CTA** | Prepare feedback email |

**Form:** service type (optional), overall rating (required), customer care, training/CPD relevance, what worked, what to improve, optional name/email, and an optional request to be contacted about a possible testimonial.

**Privacy and delivery:** do not request patient-identifiable or sensitive health information. The prototype does not store or transmit survey data; it prepares a `mailto:` draft to pantahealthcaresolutions@gmail.com that the respondent reviews and sends. Connect an approved form service before replacing this explicit email-draft flow with direct submission.

**Testimonial rule:** permission to discuss a quote is not publication consent. Obtain written approval, attribution details and practice permission before publishing any testimonial.

#### 6.14.3 What happens next

1. **We read your enquiry.** A member of the Panta team reviews your practice context and the service you're interested in.
2. **We contact you.** We'll arrange a focused conversation — usually 30 minutes — to understand the practice and the urgency.
3. **You get a clear next step.** We'll tell you what we recommend, what it involves and what it costs, without pressure.

**Response time:** “We respond within one business day.” **Confirm.**

---

### 6.16 Training programmes — `/training`

| Field | Definition |
|---|---|
| **Template** | Programme overview |
| **Goal** | Explain the three training programmes named in the home credential strip |
| **Audience** | Healthcare employers, learners and teams considering QCTO training |
| **SEO title** | QCTO Training Programmes — Panta Healthcare Solutions |
| **Primary CTA** | Ask about a programme |

List Health and Safety Assistance, Occupational Health and Safety Officer, and Home-Based Care with a short description and indicative learning areas. Do not label the outline as a placeholder or imply that the listed areas are the exact approved curriculum.

**Accuracy note:** programme titles, module sequence, entry criteria, assessment and certification must be confirmed against the current QCTO-approved curriculum and Panta's delivery scope before enrolment.

### 6.17 Continuing development — `/continuing-development`

| Field | Definition |
|---|---|
| **Template** | Editorial / service |
| **Goal** | Introduce Panta's continuing CPD and team-development offer with a short, practical draft |
| **Audience** | HPCSA-regulated practitioners and healthcare teams |
| **SEO title** | Continuing Development & CPD — Panta Healthcare Solutions |
| **Primary CTA** | Discuss CPD for your team |

Explain that effective development connects a learning need to relevant activity, application at work, and reflection. Include practice-relevant topic examples, but do not promise CPD points for attendance alone.

**Accuracy note:** direct visitors to the current HPCSA guidance and ask them to confirm activity recognition and points with Panta before booking. Suggested references: [HPCSA CPD information](https://www.hpcsa.co.za/cpd) and the [WHO health workforce education and training overview](https://www.who.int/teams/health-workforce/health-workforce-education-and-training).

### 6.18 Book a consultation — `/book`

| Field | Definition |
|---|---|
| **Template** | Booking |
| **Goal** | Convert high-intent visitors into a scheduled readiness conversation |
| **Audience** | Practice owners and managers ready to act |
| **SEO title** | Book a Readiness Consultation — Panta |
| **Meta description** | Book a focused readiness consultation with Panta Healthcare Solutions. Identify your compliance gaps, priorities and the right next step. |
| **H1** | Book a readiness consultation. |
| **Standfirst** | A focused 30-minute conversation about where your practice stands, what needs attention and the right next step. No obligation. No jargon. |
| **Primary CTA** | Request consultation |
| **Schema** | `ContactPage`, `LocalBusiness`, `BreadcrumbList` |

#### Sections

| # | Section | Component | Content |
|---|---|---|---|
| 1 | Hero | `CompactHero` | H1 + standfirst |
| 2 | What to expect | `StepList` | 3 steps |
| 3 | Booking form / calendar | `BookingLayout` | Form + Cal.com/Calendly embed |
| 4 | Contact fallback | `ContactStrip` | Phone and email |
| 5 | Privacy note | `Prose` | POPIA consent + link |

#### 6.15.1 What to expect

1. **A 30-minute call.** We listen first: your practice, your history, your concerns and any inspection timeline.
2. **A practical conversation.** We'll discuss the gaps that matter, the options that fit and what is realistically achievable.
3. **A clear next step.** If we're the right fit, we'll propose a scope. If we're not, we'll tell you honestly.

#### 6.15.2 Booking form fields

| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | text | Yes | |
| Practice name | text | Yes | |
| Your role | select | Yes | |
| Work email | email | Yes | |
| Contact number | tel | Yes | |
| Service interest | select | Yes | Tier 1/2/3, Risk, Training, QI, OHS, not sure |
| Practice size | select | No | 1 clinician, 2–5, 6–15, 16+ |
| Preferred date/time | calendar | Yes | Cal.com/Calendly embed |
| What would you like to cover? | textarea | No | Max 600 characters |
| Consent | checkbox | Yes | Unchecked; privacy policy link |
| Submit | button | — | “Request consultation” |

**Rules:** if the calendar embed fails, show the form and a phone/email fallback. Do not require a booking before a human responds if the calendar is unavailable. Pass UTM parameters to the booking tool.

#### 6.15.3 Booking page privacy note

> We use the information you provide to respond to your enquiry and prepare for the consultation. We do not sell your data. Read our [privacy policy](/legal/privacy-policy).

---

### 6.19 Legal pages

| Route | Page | Key content | Owner |
|---|---|---|---|
| `/legal/privacy-policy` | Privacy & POPIA Policy | What data is collected; why; lawful basis; how it is stored; retention; sharing; cross-border transfers; data subject rights; information officer; cookies; how to complain to the Information Regulator | Legal / client |
| `/legal/cookie-policy` | Cookie Policy | Essential vs analytics cookies; list of cookies; consent; how to withdraw; browser controls | Legal / dev |
| `/legal/terms` | Terms of Use | Website use; intellectual property; no professional advice; limitations; governing law (South Africa); contact | Legal / client |
| `/legal/paia-manual` | PAIA Manual | Only if required under PAIA; manual prepared and published per the Act | Legal / client |

**Legal page template**

```
1. Breadcrumbs
2. H1 + last updated
3. Prose (max 760px)
4. Table of contents (if long)
5. Contact for privacy queries
```

**Rules:** legal review required before launch. Do not copy a generic policy from another site. The privacy policy must match the actual forms, analytics and CRM integrations. POPIA consent records must be stored with a version and timestamp.

---

### 6.20 Thank-you and utility pages

The copy for `/thank-you`, `/404` and `/500` is in 5.8–5.10.

**Thank-you page requirements**

- Confirm the submission and set expectations.
- Include the phone number and email.
- Link to the approach page and insights.
- Fire the conversion event once, after consent.
- Do not auto-redirect; the user may want to read the confirmation.

---

## 7. Content models

Use typed content objects in `content/` for the first build. If a CMS is added, these become the schema. The field names are suggestions; keep them stable once components depend on them.

### 7.1 `ServiceTier`

```ts
export type ServiceTier = {
  slug: string;
  tier: 1 | 2 | 3;
  name: string;
  shortName: string;
  seoTitle: string;
  metaDescription: string;
  standfirst: string;
  bestFor: string[];
  inclusions: { title: string; description: string }[];
  outcomes: string[];
  process: { title: string; description: string; output?: string }[];
  faqs: FAQ[];
  related: string[]; // slugs
  featured?: boolean;
  priceNote?: string; // "Request a quote"
};
```

### 7.2 `SpecialistService`

```ts
export type SpecialistService = {
  slug: string;
  name: string;
  shortName: string;
  icon: string; // Lucide name
  seoTitle: string;
  metaDescription: string;
  standfirst: string;
  intro: string[];
  sections: ContentSection[];
  faqs: FAQ[];
  related: string[];
};
```

### 7.3 Shared models

```ts
export type FAQ = {
  question: string;
  answer: string;
};

export type Value = {
  number: number;
  title: string;
  description: string;
  icon?: string;
};

export type MethodologyPhase = {
  number: number;
  title: string;
  description: string;
  outputs: string[];
};

export type RiskDomain = {
  number: number;
  title: string;
  intro: string;
  risks: string[];
  regulatory: string[];
};

export type TrainingModule = {
  number: number;
  title: string;
  intro: string;
  covers: string[];
  delivery: string;
  icon: string;
};

export type QIPillar = {
  number: number;
  title: string;
  intro: string;
  activities: string[];
  output?: string;
};

export type Stat = {
  value: string;
  label: string;
  source?: string;
};

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export type SEO = {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  noIndex?: boolean;
};
```

### 7.4 `Article`

```ts
export type Article = {
  slug: string;
  title: string;
  standfirst: string;
  category: "NHI" | "Inspection" | "Risk" | "Training" | "QI" | "Medicines";
  publishedAt: string; // ISO
  updatedAt?: string;
  readingTime: number; // minutes
  author?: { name: string; role: string; image?: string };
  heroImage?: { src: string; alt: string };
  keyTakeaways: string[];
  body: string; // MDX
  related: string[];
  seo: SEO;
};
```

### 7.5 `SiteSettings`

```ts
export type SiteSettings = {
  name: string;
  descriptor: string;
  url: string;
  phonePrimary: string;
  phoneSecondary?: string;
  email: string;
  address: {
    street: string;
    suburb: string;
    city: string;
    province: string;
    postalCode?: string;
    country: string;
  };
  hours?: string;
  social?: { label: string; href: string }[];
  bookingUrl?: string;
  analyticsId?: string;
};
```

### 7.6 Content rules for the CMS

- Required fields cannot be empty; the schema enforces the H1, meta description and CTA.
- Slugs are generated from the title but can be overridden; once published, they are locked unless a redirect is created.
- FAQs are limited to 120 words per answer and 8 per page.
- Images require alt text; decorative images are flagged.
- Every service page must link to at least two related services and one CTA.
- Legal and privacy content is versioned; the “last updated” date is mandatory.

---

## 8. Copy deck: reusable blocks

### 8.1 Boilerplate

**25 words**

> Panta Healthcare Solutions is a South African healthcare advisory practice helping GPs and specialists build inspection-ready, patient-centred quality systems.

**50 words**

> Panta Healthcare Solutions is a specialist South African healthcare quality partner established in 2022. We help healthcare practices and providers become inspection-ready through practical compliance, risk assessment, continuous training and quality improvement — building systems that hold long after the inspection.

**100 words**

> Panta Healthcare Solutions is a specialist South African healthcare advisory practice established in May 2022 and headquartered in Naturena, Johannesburg. We help GP practices and specialists navigate the Regulated Norms and Standards, NHI accreditation requirements and the everyday demands of quality care. Our work spans regulatory compliance, clinical governance, infection prevention, medicines management, staff training and quality improvement. We are not auditors or bureaucratic watchdogs. We are practical partners who build systems with your team, transfer skills and leave the standard owned by your practice — not dependent on us.

### 8.2 Approved statistics

| Statistic | Value | Source | Use |
|---|---|---|---|
| Healthcare quality leadership | 30+ years | Profile p.4 | Home, About, Why Panta |
| Established | May 2022 | Profile p.5 | About, footer |
| Service tiers | 3 | Profile p.11–13 | Home, Services |
| Risk domains | 6 | Profile p.24–27 | Home, Risk |
| Methodology phases | 6 | Profile p.19–20 | Home, Approach |
| QI pillars | 4 | Profile p.33–36 | Home, QI |
| Training modules | 4 | Profile p.30–31 | Home, Training |

**Rules:** do not add “practices served”, “pass rate”, “inspections passed” or similar until the client supplies verified data.

### 8.3 Value propositions

| Proposition | Supporting line |
|---|---|
| **Built from the inside** | 30+ years inside South African healthcare, not a generic consulting playbook. |
| **Practical, not theoretical** | Plain-language SOPs, real workflows and recommendations ranked by risk. |
| **Skills transfer, not dependency** | Your team owns the system before we leave. |
| **Rooted in South African reality** | Regulated Norms and Standards, HPCSA Ethical Rules, IPC Guidelines and the OHS Act — not imported frameworks. |
| **End-to-end** | From scoping to post-inspection sustainability, one team walks the full distance. |
| **Honest and confidential** | No inflated promises, no scope creep, no dependency relationships. |

### 8.4 Global FAQ

Use these on the services hub, contact page or a future FAQ page. Do not duplicate every question on every page; select the 4–5 most relevant.

**1. What is the difference between the three packages?**  
Tier 1 gives you an honest baseline: an assessment, a gap analysis and a prioritised report. Tier 2 adds hands-on implementation: priority SOPs, policy alignment, IPC and patient safety support, compliance packaging and staff orientation. Tier 3 adds a full mock inspection, readiness verification, pre- and post-inspection support and a sustainability plan.

**2. How long does an engagement take?**  
It depends on the tier, the size of the practice and how quickly documents and staff are available. Tier 1 is typically 2–3 weeks, Tier 2 6–10 weeks and Tier 3 10–16 weeks. We confirm the timeline after scoping. **Proposed — confirm.**

**3. Do you guarantee inspection success?**  
No. We provide advisory and implementation support. Inspection and accreditation outcomes remain the responsibility of the practice and the relevant authority. What we can promise is an honest assessment, a practical plan and systems built to the standard.

**4. Do you work outside Johannesburg?**  
**Confirm.** Panta is headquartered in Naturena, Johannesburg and describes its coverage as South Africa. Travel and remote support can be scoped.

**5. Do you assist with practice registration?**  
Yes. Formal practice registration assistance is included in Tier 1 and Tier 3.

**6. Do you provide generic SOP templates?**  
No. SOPs are drafted and customised to your practice's actual workflow. Generic templates are exactly what Panta was built to replace.

**7. Can you train our staff?**  
Yes. Staff training covers clinical, administrative, support and cleaning, practice management and substitute/relief staff, across four modules.

**8. What is a mock inspection?**  
A full simulation of the actual inspection, using the same methodology and standards. It tests files, staff, the facility and systems under realistic conditions, so final gaps can be closed before the real visit.

**9. How do you handle confidentiality?**  
Every engagement is treated as confidential. We agree the scope and data access before we start, work within POPIA and your policies, and do not publish or share practice information without permission.

**10. How do we get started?**  
Book a readiness consultation or send an enquiry. We'll arrange a focused conversation, understand your context and recommend the right next step.

### 8.5 Tone examples

| Avoid | Use |
|---|---|
| “Panta is a world-class, innovative solutions provider.” | “Panta is a specialist South African healthcare advisory practice.” |
| “We will ensure you pass your inspection.” | “We build the systems that give you the best chance of a successful inspection.” |
| “Our holistic, synergistic approach leverages best practice.” | “We work from the standards that apply to your practice, in plain language.” |
| “Don't risk failing your inspection — act now!” | “If an inspection is coming up, tell us the date and we'll tell you what is realistically achievable.” |
| “We offer a one-stop shop for all your compliance needs.” | “Three tiers, plus specialist support for risk, training and quality improvement.” |
| “Our proprietary methodology is second to none.” | “Six phases, from scoping to post-inspection sustainability.” |

### 8.6 Link labels

Use descriptive labels:

- “Explore the Basic Readiness Package”
- “See how the six phases work”
- “Read the director's note”
- “Compare the three packages”
- “Request a risk assessment”
- “Discuss staff training”
- “Build your QI plan”

Avoid:

- “Learn more”
- “Click here”
- “Read more”
- “Find out more”

---

## 9. SEO and metadata plan

### 9.1 Keyword map

| Page | Primary keyword | Secondary keywords |
|---|---|---|
| Home | healthcare compliance South Africa | inspection-ready GP practice, healthcare compliance advisory, NHI compliance |
| About | Panta Healthcare Solutions | healthcare quality consultants South Africa, healthcare advisory Johannesburg |
| Services hub | healthcare compliance services | compliance packages for GP practices, healthcare compliance consultant |
| Tier 1 | practice compliance assessment | baseline compliance assessment, practice registration assistance, compliance gap report |
| Tier 2 | healthcare compliance implementation | SOP drafting for medical practice, policy alignment, IPC support |
| Tier 3 | inspection readiness certification | mock inspection healthcare, accreditation readiness, certification readiness |
| Risk | healthcare risk assessment | risk register medical practice, clinical risk assessment, IPC risk |
| Training | healthcare staff training | medical practice staff training, IPC training, medicines management training |
| QI | quality improvement plan healthcare | QI plan medical practice, quality improvement programme |
| OHS | occupational health services | medicals, audiology, spirometry, fitness certification, OHS training |
| Approach | healthcare compliance methodology | inspection-focused methodology, six-phase compliance |
| Why Panta | why choose Panta | healthcare compliance partner, compliance consultant South Africa |
| Insights | healthcare compliance insights | NHI accreditation, inspection checklist, risk register |
| Contact | contact Panta Healthcare Solutions | healthcare compliance consultant Johannesburg |
| Book | book compliance consultation | readiness consultation, healthcare compliance consultation |

### 9.2 Consolidated metadata

| Route | Title (≤60) | Meta description (≤155) |
|---|---|---|
| `/` | Healthcare Compliance & Inspection Readiness — Panta | Panta helps South African healthcare practices and providers become inspection-ready and sustain quality care through practical compliance, training and quality improvement. |
| `/about` | About Panta Healthcare Solutions — Compliance Advisory | Established in 2022, Panta is a South African healthcare advisory practice led by 30+ years of quality, compliance and health systems experience. |
| `/services` | Healthcare Compliance Services & Tiers — Panta | Three readiness tiers for healthcare providers, plus risk assessment, continuous staff training, quality improvement and occupational health support. |
| `/services/basic-readiness` | Basic Readiness Package — Healthcare Compliance — Panta | A structured baseline compliance assessment, certification readiness gap analysis and prioritised report for South African GP practices and specialists. |
| `/services/standard-compliance` | Standard Compliance & Implementation — Panta | Baseline assessment plus hands-on implementation: priority SOPs, policy alignment, IPC and patient safety support, compliance files and staff orientation. |
| `/services/comprehensive-certification` | Comprehensive Certification Readiness — Panta | Full compliance implementation, mock inspection, readiness verification and post-inspection sustainability for GP practices and specialists. |
| `/services/risk-assessment` | Healthcare Risk Assessment — Six Domains — Panta | A six-domain risk assessment for GP practices and specialists, with a risk register, likelihood × impact ratings and prioritised corrective actions. |
| `/services/staff-training` | Healthcare Staff Training & Development — Panta | Compliance training for clinical, administrative, cleaning and management staff: four modules, on-site coaching and a training evidence portfolio. |
| `/services/quality-improvement` | Quality Improvement Planning for Healthcare — Panta | A four-pillar quality improvement planning service for GP practices and specialists: assess, plan, implement and monitor, review and embed. |
| `/services/occupational-health` | Occupational Health & Safety Services — Panta | Occupational health medicals, audiology, spirometry, drug and HIV testing, fitness certification and OHS training for South African workplaces. |
| `/approach` | Our Approach & Six-Phase Methodology — Panta | Practical, inspection-focused compliance support rooted in South African regulatory reality — with skills transfer and a six-phase methodology. |
| `/why-panta` | Why Choose Panta Healthcare Solutions — Compliance Advisory | Practical systems, continuous training and ongoing support to help healthcare providers sustain quality care across South Africa. |
| `/insights` | Insights for Inspection-Ready Practices — Panta | Practical guidance on NHI accreditation, inspection readiness, risk registers, staff training and quality improvement for South African practices. |
| `/contact` | Contact Panta Healthcare Solutions — Johannesburg | Contact Panta Healthcare Solutions in Naturena, Johannesburg. Call 082 782 4413, email pantahealthcaresolutions@gmail.com or send an enquiry. |
| `/training` | QCTO Training Programmes — Panta Healthcare Solutions | Explore Panta's health and safety assistance, occupational health and safety officer, and home-based care training programmes. |
| `/continuing-development` | Continuing Development & CPD — Panta Healthcare Solutions | Practical continuing professional development ideas for healthcare teams, with guidance to check current HPCSA requirements. |
| `/book` | Book a Readiness Consultation — Panta | Book a focused readiness consultation with Panta Healthcare Solutions. Identify your compliance gaps, priorities and the right next step. |

### 9.3 Schema plan

| Page | Schema |
|---|---|
| All pages | `Organization`, `WebSite`, `BreadcrumbList` |
| Home | `Organization`, `WebSite`, `Service` (three tiers), `FAQPage` if FAQ is visible |
| About | `Organization`, `Person` (director, once confirmed) |
| Services / tiers | `Service`, `Offer` (if pricing is added), `FAQPage` |
| Risk / training / QI | `Service`, `FAQPage` |
| Insights index | `Blog` |
| Articles | `Article`, `BreadcrumbList`, `Person` (author) |
| Contact / book | `ContactPage`, `LocalBusiness` or `ProfessionalService` |
| Legal | `WebPage` |

**LocalBusiness NAP**

```
Panta Healthcare Solutions
55 Marguerite Crescent
Naturena, Johannesburg
Gauteng, South Africa
+27 82 782 4413
pantahealthcaresolutions@gmail.com
https://www.pantahealthcare.co.za
```

### 9.4 Internal linking model

| From | Link to |
|---|---|
| Home | 3 tiers, services hub, approach, why, contact, book |
| About | approach, services, why, contact |
| Services hub | 3 tiers, 3 specialist services, OHS, contact |
| Tier 1 | Tier 2, Tier 3, Risk Assessment, book |
| Tier 2 | Tier 1, Tier 3, Staff Training, QI, book |
| Tier 3 | QI, Risk Assessment, Staff Training, book |
| Risk | QI, Tier 3, Training, book |
| Training | QI, Tier 2, Tier 3, book |
| QI | Risk, Training, Tier 3, book |
| Approach | services, why, book |
| Why | about, approach, book |
| Articles | relevant service, book, 2 related articles |
| Contact | book, privacy policy |

**Rules:** 3–6 internal links per page; descriptive anchor text; no orphan pages; every page reachable within 2 clicks of the home page.

### 9.5 Local SEO

- Claim and complete the Google Business Profile: name, address, phone, hours, services, photos, description.
- Keep NAP identical across the site, Google, Bing, LinkedIn and any directories.
- Add a map embed on the contact page (lazy-loaded, with a text address).
- Encourage reviews from real clients; never fabricate them.
- Publish location-relevant content only if Panta serves multiple areas; do not create thin “compliance consultant in [suburb]” pages.

### 9.6 Content calendar (first 6 months)

| Month | Article | Service link |
|---|---|---|
| 1 | NHI accreditation readiness | Tier 2 / Tier 3 |
| 2 | Inspection-readiness checklist | Tier 1 / Tier 2 |
| 3 | How to build a risk register | Risk Assessment |
| 4 | What a QI Plan should contain | QI |
| 5 | Staff training evidence | Staff Training |
| 6 | Medicines management gaps | Risk / Tier 2 |

**Cadence:** one substantial article per month is better than four thin posts. Update articles when the regulations change and show the “last updated” date.

### 9.7 Technical SEO checklist

- [ ] Server-rendered HTML for all indexable pages.
- [ ] Unique title and meta description per page.
- [ ] Canonical URLs.
- [ ] Open Graph and Twitter cards with a 1200×630 image.
- [ ] `sitemap.xml` and `robots.txt`.
- [ ] `hreflang` only if a second language is added.
- [ ] 301 redirects for legacy URLs.
- [ ] Clean 404 with helpful links.
- [ ] Image alt text and descriptive file names.
- [ ] Internal links use `<a href>`, not JavaScript-only navigation.
- [ ] Page speed budgets met.
- [ ] Structured data validated with the Rich Results Test.
- [ ] Google Search Console and Bing Webmaster verified.
- [ ] Analytics and conversion events configured with consent.

### 9.8 Measurement plan

| Event | Trigger | Destination |
|---|---|---|
| `cta_book_click` | Click “Book a readiness consultation” | Analytics |
| `cta_call_click` | Click a `tel:` link | Analytics |
| `cta_email_click` | Click a `mailto:` link | Analytics |
| `form_start` | First field focus | Analytics |
| `form_submit` | Successful enquiry | Analytics + CRM |
| `booking_complete` | Calendar confirmation | Analytics + CRM |
| `service_view` | Service page view | Analytics |
| `faq_open` | FAQ accordion open | Analytics |
| `article_read` | 75% scroll on an article | Analytics |

**Rules:** no personal data in event parameters; respect consent; document the measurement plan in the analytics property.

---

## 10. Content gaps and client decisions

These items block or risk the build. Resolve them before the page they affect goes to final design.

| # | Gap | Why it matters | Owner | Needed by |
|---|---|---|---|---|
| 1 | Director's full name, title, qualifications and headshot | The About page and every trust claim depend on it; “she” cannot carry the story alone | Client | Before About design |
| 2 | Evidence for “30+ years” and “helped architect the standard” | Claims must be substantiated; regulated audiences are sceptical | Client | Before copy sign-off |
| 3 | Client testimonials or case studies | Invite feedback; publish real testimonials only after written consent and attribution approval | Client | Before publishing any quote |
| 4 | Pricing model | “Request a quote” is the default; if prices are published, the tier cards and schema change | Client | Before services design |
| 5 | Service area | National vs Gauteng-only changes the copy, local SEO and travel terms | Client | Before Contact/SEO |
| 6 | Business hours and response time | Contact and booking pages promise a response; the promise must be true | Client | Before Contact/Book |
| 7 | Social profiles and WhatsApp | Footer and contact page should not show empty links | Client | Before footer build |
| 8 | Logo vector files | The scanned logo is not production quality; favicon and OG need vectors | Client / designer | Before brand build |
| 9 | Photography rights and model releases | The profile images may not be licensed for web; patient images need consent | Client | Before design |
| 10 | Privacy policy, cookie policy, terms, PAIA manual | POPIA compliance and form consent; legal review required | Client / legal | Before launch |
| 11 | Booking tool and CRM | Determines the `/book` integration and lead routing | Client | Before Book build |
| 12 | Analytics and consent approach | Determines the cookie banner and event plan | Client | Before launch |
| 13 | Legal entity name and registration number | Footer and terms | Client | Before launch |
| 14 | Partner/accreditation logos | Only display with permission; affects the trust strip | Client | Before Home final |
| 15 | Tier 2 scope confirmation | The print profile contradicts itself; the web copy assumes implementation is included | Client | Before Tier 2 copy |
| 16 | Delivery format for training (on-site/online) | Affects the training page FAQ and operations | Client | Before Training final |
| 17 | OHS operating model (on-site, partner clinic, referral) | Affects the OHS page and quote process | Client | Before OHS page |
| 18 | Certificate/accreditation wording for training | Avoid implying accreditation that does not exist | Client | Before Training final |

---

## 11. Build and content phases

### Phase 0 — Foundations and content (1–2 weeks)

**Deliverables**

- Approve `DESIGN_SYSTEM.md` and `SITE_MAP.md`.
- Resolve the top 10 content gaps (Section 10).
- Approve the sitemap, navigation labels and CTA library.
- Obtain logo vectors, fonts confirmation and the first photo batch.
- Set up the repository, hosting, domain and analytics.

**Exit criteria**

- Written sign-off on the sitemap and design system.
- All launch-blocking content gaps have an owner and a date.

### Phase 1 — Design system and shell (1–2 weeks)

**Deliverables**

- Token CSS and Tailwind theme.
- Fonts loaded with `next/font`.
- `Container`, `Section`, `Button`, `SectionHeading`, `Eyebrow`, `Prose`, `Footer`, `Header`, `MobileNav`.
- Home hero and one service page as visual proof.
- Accessibility baseline: skip link, focus states, contrast.

**Exit criteria**

- Home and one service page pass axe and keyboard checks.
- Tokens are used consistently; no one-off hex values.
- Client approves the visual direction.

### Phase 2 — Core conversion pages (2–3 weeks)

**Deliverables**

- Home.
- Services hub.
- Three tier pages.
- Contact and booking forms.
- Thank-you, 404, 500.
- Analytics events and form delivery.

**Exit criteria**

- Primary journey works end to end: Home → Service → Contact/Book → Thank-you.
- Forms deliver to the correct inbox/CRM.
- Mobile 320px and 768px reviewed.
- Lighthouse budgets met on the core pages.

### Phase 3 — Trust and specialist pages (2–3 weeks)

**Deliverables**

- About.
- Approach.
- Why Panta.
- Risk Assessment.
- Staff Training.
- Quality Improvement.
- Occupational Health.

**Exit criteria**

- All service content is approved and consistent with the tier comparison.
- Tier 2 copy is corrected; Phase 3 output is corrected.
- Internal links complete; no orphan pages.
- FAQ schema validated.

### Phase 4 — Insights and SEO (2 weeks, can overlap)

**Deliverables**

- Insights index and article template.
- First three articles.
- Metadata, Open Graph images, sitemap, robots.
- Google Business Profile and Search Console.
- Structured data for Organization, Service, Article, FAQ, Breadcrumb.

**Exit criteria**

- Metadata and canonicals verified.
- Rich Results Test passes.
- First articles reviewed by a subject expert.
- Internal links from articles to services.

### Phase 5 — QA and launch (1 week)

**Deliverables**

- Full accessibility audit.
- Cross-browser and device testing.
- Performance audit.
- Legal pages published.
- Redirect map.
- Launch checklist signed off.
- Monitoring and backup plan.

**Exit criteria**

- Zero critical/serious axe issues.
- Lighthouse Performance ≥90, Accessibility ≥95, SEO 100 on key templates.
- All forms and booking flows tested.
- Client sign-off on copy, images and claims.
- Rollback plan documented.

### Backlog (post-launch)

- Case studies (with consent).
- Downloadable inspection checklist (lead magnet).
- Resource library.
- Afrikaans translation, if needed.
- Client portal or compliance dashboard (only if it becomes a product).
- Webinar or training registration.
- Additional articles and regulatory updates.

---

## Appendix: source page map

Page references are **PDF page numbers** (the file's 39 pages), not the printed table-of-contents numbers in the profile. The TOC is offset by one from “Our Approach” onward.

| PDF page | Content | Website destination |
|---|---|---|
| 1 | Cover, logo, contact strip, circular montage | Home hero, brand assets |
| 2 | Table of contents | Navigation and section labels |
| 3 | Overview, manifesto, differentiators | Home “The reality”, About |
| 4 | Director's note, founder quote | About director, Home quote |
| 5 | Who we are, the gap, landscape | About story and gap |
| 6 | Reach & focus areas | Home focus grid, About |
| 7 | “Building safer inspection-ready GP practices” | Campaign line, service heroes |
| 8 | Vision & mission | About |
| 9 | Core values | About values |
| 10 | “Turning compliance into everyday excellence” | Campaign line |
| 11 | Services intro, Tier 1 | Services hub, Tier 1 |
| 12 | Tier 2 | Tier 2 (copy corrected) |
| 13 | Tier 3 | Tier 3 |
| 14 | Additional value-added services | Occupational Health |
| 15 | “Supporting healthcare practices…” | Campaign line |
| 16 | Our approach, practical over theoretical | Approach |
| 17 | Skills transfer, rooted in SA reality | Approach |
| 18 | Honest, ethical, confidential | Approach |
| 19–20 | Methodology phases 1–6 | Approach, Home process |
| 21 | Why choose us | Why Panta, Home |
| 22 | Partnership & support | Why Panta |
| 23 | “Behind every checklist is a patient” | Campaign line, patient safety |
| 24–27 | Risk assessment, domains, register, rating | Risk Assessment |
| 28 | Why this matters, availability | Risk Assessment |
| 29–32 | Staff training, categories, modules, evidence | Staff Training |
| 33–37 | Quality improvement, pillars, options | Quality Improvement |
| 38 | Contact details | Contact, footer |
| 39 | Back cover, tagline, logo | Footer, OG image |

### Source corrections applied in this plan

| Source | Issue | Correction |
|---|---|---|
| p.11 Tier 1 | Describes “The Standard Package” and active implementation | Tier 1 copy rewritten to describe the baseline package |
| p.12 Tier 2 | Repeats the Tier 1 “Basic Readiness Package” paragraph | Tier 2 copy rewritten to describe implementation |
| p.19 Phase 3 | Output repeats Phase 1 (“Agreed scope / Confirmed service tier / Project launched”) | Corrected to “Gap Analysis Report / Prioritised Implementation Plan / Confirmed timeline” |
| p.24 | “Panta Healthcare Solution's Risk Assessment” | “Panta Healthcare Solutions' Risk Assessment” |
| p.22 | “a GPs and Specialists” | “a GP or specialist” |
| p.27 | “Moderare” | “Moderate” |
| p.11–13 | “GPs” and “Specialists” capitalised inconsistently | “GP practices and specialists” in body copy |

### Document control

| Version | Date | Author | Change |
|---|---|---|---|
| 1.0 | 7 Dec 2026 | Planning team | Initial sitemap and content definitions extracted from the company profile |

---

*End of document. Companion: `DESIGN_SYSTEM.md` for tokens, components, accessibility and React implementation.*

