/* =========================================
   1. DESIGN TOKENS & RESET
   ========================================= */
:root {
  --navy: #1b4366;
  --navy-dark: #14334f;
  --navy-accent: #8aa8c7;
  --sidebar-bg: rgba(240, 243, 247, 0.84);
  --photo-fill: #dce8f5;
  --photo-border: #93adc6;
  --text-dark: #111827;
  --text-body: #1f2937;
  --text-muted: #4b5563;
  --white: #ffffff;
  --page-w: 210mm;
  --page-h: 297mm;
  --photo-zoom: 1;
  --photo-pos-y: 50%;
  --cv-scale: 1;
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body {
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: #d8dfe8;
  color: var(--text-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.hidden {
  display: none !important;
}

/* =========================================
   2. VIEW-ONLY BAR & EDITOR TOOLBAR
   ========================================= */
.view-bar,
.editor-toolbar {
  position: sticky;
  top: 10px;
  z-index: 100;
  width: min(960px, calc(100% - 20px));
  margin: 12px auto 0;
  padding: 10px 14px;
  background: rgba(20, 32, 46, 0.94);
  backdrop-filter: blur(10px);
  color: var(--white);
  border-radius: 12px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.28);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.view-bar {
  width: min(794px, calc(100% - 20px));
}

.view-brand {
  font-size: 13px;
  font-weight: 600;
  color: #e2e8f0;
  letter-spacing: 0.2px;
}

.toolbar-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 11px;
  border-radius: 8px;
  border: 1px solid transparent;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s ease, transform 0.12s ease, opacity 0.18s ease;
  user-select: none;
}

.btn:active {
  transform: scale(0.97);
}

.btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

.btn-primary {
  background: #2563eb;
  color: var(--white);
}

.btn-primary:hover {
  background: #1d4ed8;
}

.btn-save {
  background: #059669;
  color: var(--white);
}

.btn-save:hover {
  background: #047857;
}

.btn-save.has-unsaved {
  box-shadow: 0 0 0 2px rgba(52, 211, 153, 0.55);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.12);
  color: var(--white);
  border-color: rgba(255, 255, 255, 0.16);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

.btn-ghost {
  background: transparent;
  color: #cbd5e1;
  border-color: rgba(255, 255, 255, 0.14);
}

.btn-ghost:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--white);
}

.btn-ghost-dark {
  background: #f1f5f9;
  color: #334155;
}

.btn-ghost-dark:hover {
  background: #e2e8f0;
}

.photo-controls {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 4px 9px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  font-size: 11px;
  color: #e2e8f0;
}

.photo-controls label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.photo-controls input[type="range"] {
  width: 58px;
  accent-color: #60a5fa;
  cursor: pointer;
}

/* =========================================
   3. TOAST & PIN MODAL
   ========================================= */
.status-toast {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 200;
  padding: 10px 18px;
  border-radius: 999px;
  background: #0f172a;
  color: var(--white);
  font-size: 13px;
  font-weight: 600;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.35);
  white-space: nowrap;
}

.status-toast.success {
  background: #065f46;
}

.status-toast.error {
  background: #991b1b;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(15, 23, 42, 0.58);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.modal-card {
  width: 100%;
  max-width: 360px;
  background: var(--white);
  border-radius: 14px;
  padding: 22px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.3);
}

.modal-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 6px;
}

.modal-card p {
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--text-muted);
  margin-bottom: 14px;
}

.modal-card input[type="password"] {
  width: 100%;
  padding: 10px 12px;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  font-family: inherit;
  font-size: 15px;
  letter-spacing: 3px;
  outline: none;
  margin-bottom: 10px;
}

.modal-card input[type="password"]:focus {
  border-color: var(--navy);
}

.modal-error {
  color: #dc2626 !important;
  font-weight: 600;
  margin-bottom: 12px !important;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 6px;
}

/* =========================================
   4. A4 PAGE CANVAS & MOBILE AUTO-SCALE
   ========================================= */
.cv-wrapper {
  display: flex;
  justify-content: center;
  padding: 18px 10px 42px;
  overflow-x: hidden;
}

.cv-scale-box {
  position: relative;
  width: var(--page-w);
  height: var(--page-h);
}

.cv-page {
  position: relative;
  width: var(--page-w);
  height: var(--page-h);
  background: var(--white);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.22);
  display: grid;
  grid-template-columns: 71mm 1fr;
  overflow: hidden;
  transform: scale(var(--cv-scale));
  transform-origin: top left;
}

/* Subtle Geometric Background SVG */
.bg-pattern {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

/* =========================================
   5. LEFT SIDEBAR
   ========================================= */
.sidebar {
  position: relative;
  z-index: 1;
  background: var(--sidebar-bg);
  display: flex;
  flex-direction: column;
  height: 100%;
  border-right: 1px solid rgba(27, 67, 102, 0.06);
}

.photo-section {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 7.5mm 0 6mm;
}

.photo-ring {
  position: relative;
  width: 45mm;
  height: 45mm;
  border-radius: 50%;
  border: 3.5px solid var(--photo-border);
  background: var(--photo-fill);
  box-shadow: 0 4px 14px rgba(27, 67, 102, 0.14);
  overflow: hidden;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s ease;
}

body.is-view-mode .photo-ring {
  cursor: default;
}

body.is-edit-page .photo-ring:hover {
  border-color: var(--navy);
}

body.is-view-mode .photo-placeholder span {
  display: none;
}

.profile-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% var(--photo-pos-y);
  transform: scale(var(--photo-zoom));
  transform-origin: center center;
  display: block;
}

.photo-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  color: var(--navy);
  text-align: center;
  user-select: none;
}

.photo-placeholder svg {
  width: 38px;
  height: 38px;
  opacity: 0.72;
}

.photo-placeholder span {
  font-size: 9pt;
  font-weight: 700;
  letter-spacing: 0.3px;
}

.name-banner {
  background: var(--navy);
  color: var(--white);
  margin-right: 3.5mm;
  padding: 5.5mm 5.5mm 5.5mm 6.5mm;
  border-radius: 0 11px 11px 0;
  box-shadow: 0 4px 12px rgba(27, 67, 102, 0.16);
}

.name-banner h1 {
  font-size: 18.5pt;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 0.4px;
  color: var(--white);
  margin-bottom: 2.2mm;
}

.name-banner .job-title {
  font-size: 9.8pt;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
  letter-spacing: 0.15px;
}

.sidebar-body {
  padding: 6mm 6mm 6mm 6.5mm;
  display: flex;
  flex-direction: column;
  gap: 6mm;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 3mm;
}

.contact-item {
  display: grid;
  grid-template-columns: 15px 1fr;
  align-items: start;
  gap: 8px;
  font-size: 8.6pt;
  line-height: 1.4;
  color: var(--text-dark);
}

.contact-item .icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--navy);
  margin-top: 1.5px;
}

.contact-item .icon svg {
  width: 13.5px;
  height: 13.5px;
}

/* =========================================
   6. SHARED SECTION HEADINGS & BULLETS
   ========================================= */
.section-heading {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5pt;
  font-weight: 700;
  color: var(--navy);
  padding-bottom: 2mm;
  margin-bottom: 3.2mm;
  border-bottom: 1.6px solid var(--navy);
  letter-spacing: 0.15px;
}

.section-heading .heading-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--navy);
}

.section-heading .heading-icon svg {
  width: 16px;
  height: 16px;
}

.bullet-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.6mm;
}

.bullet-list li {
  position: relative;
  padding-left: 11px;
  font-size: 8.55pt;
  line-height: 1.38;
  color: var(--text-body);
}

.bullet-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 5.5px;
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background-color: var(--navy);
}

.side-section .bullet-list {
  gap: 2mm;
}

.side-section .bullet-list li {
  font-size: 8.75pt;
  color: var(--text-dark);
}

/* =========================================
   7. RIGHT MAIN CONTENT
   ========================================= */
.main-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  padding: 6.5mm 0 6mm 6.5mm;
}

.summary-card {
  background: var(--navy);
  color: var(--white);
  border-radius: 11px 0 0 11px;
  padding: 5.2mm 7mm 5.5mm 6.5mm;
  box-shadow: 0 4px 14px rgba(27, 67, 102, 0.16);
}

.summary-heading {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 11.5pt;
  font-weight: 700;
  color: var(--white);
  padding-bottom: 2mm;
  margin-bottom: 3mm;
  border-bottom: 1px solid rgba(255, 255, 255, 0.35);
}

.summary-heading .heading-icon {
  display: inline-flex;
  align-items: center;
}

.summary-heading .heading-icon svg {
  width: 16px;
  height: 16px;
}

.summary-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 2mm;
}

.summary-list li {
  position: relative;
  padding-left: 11px;
  font-size: 8.7pt;
  line-height: 1.42;
  color: rgba(255, 255, 255, 0.96);
}

.summary-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 5.8px;
  width: 4.5px;
  height: 4.5px;
  border-radius: 50%;
  background-color: var(--white);
}

.main-sections {
  display: flex;
  flex-direction: column;
  gap: 5mm;
  padding: 5.5mm 7mm 0 0;
}

.content-section {
  display: flex;
  flex-direction: column;
}

.entry {
  margin-bottom: 3.8mm;
}

.entry:last-child {
  margin-bottom: 0;
}

.entry-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 1.8mm;
}

.entry-titles {
  flex: 1;
  min-width: 0;
}

.entry-titles h3 {
  font-size: 9.7pt;
  font-weight: 700;
  line-height: 1.25;
  color: var(--text-dark);
}

.entry-sub {
  font-size: 8.65pt;
  font-weight: 500;
  color: var(--text-muted);
  margin-top: 1px;
  line-height: 1.3;
}

.date-pill {
  flex-shrink: 0;
  display: inline-block;
  background: var(--navy);
  color: var(--white);
  font-size: 7.6pt;
  font-weight: 600;
  line-height: 1;
  padding: 4.5px 10px;
  border-radius: 999px;
  white-space: nowrap;
  letter-spacing: 0.15px;
  margin-top: 1px;
}

/* =========================================
   8. LIVE EDITING VISUAL CUES (EDIT MODE)
   ========================================= */
body.edit-mode .editable {
  border-radius: 3px;
  transition: outline 0.15s ease, background-color 0.15s ease;
}

body.edit-mode .editable:hover {
  outline: 1px dashed rgba(37, 99, 235, 0.55);
  outline-offset: 2px;
}

body.edit-mode .editable:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
  background-color: rgba(59, 130, 246, 0.08);
}

body.edit-mode .name-banner .editable:hover,
body.edit-mode .summary-card .editable:hover,
body.edit-mode .date-pill.editable:hover {
  outline-color: rgba(255, 255, 255, 0.7);
}

body.edit-mode .name-banner .editable:focus,
body.edit-mode .summary-card .editable:focus,
body.edit-mode .date-pill.editable:focus {
  outline-color: #93c5fd;
  background-color: rgba(255, 255, 255, 0.14);
}

/* =========================================
   9. STRICT ONE-PAGE A4 PRINT RULES
   ========================================= */
@page {
  size: A4 portrait;
  margin: 0;
}

@media print {
  html,
  body {
    width: var(--page-w);
    height: var(--page-h);
    margin: 0;
    padding: 0;
    background: var(--white) !important;
    overflow: hidden;
  }

  .no-print {
    display: none !important;
  }

  .cv-wrapper {
    padding: 0;
    margin: 0;
    display: block;
    overflow: visible;
  }

  .cv-scale-box {
    width: var(--page-w) !important;
    height: var(--page-h) !important;
  }

  .cv-page {
    width: var(--page-w);
    height: var(--page-h);
    margin: 0;
    box-shadow: none;
    transform: none !important;
    page-break-after: avoid;
    page-break-inside: avoid;
  }

  .photo-ring {
    cursor: default;
  }

  .editable {
    outline: none !important;
    background: transparent !important;
  }
}
