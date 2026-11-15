export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.admin-layout[_ngcontent-ng-c411241488] {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
}
.main-content[_ngcontent-ng-c411241488] {
  flex: 1;
  overflow-y: auto;
}
.dashboard-wrapper[_ngcontent-ng-c411241488] {
  padding: 32px;
}
.flex-between[_ngcontent-ng-c411241488] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 24px;
}
.dashboard-header[_ngcontent-ng-c411241488] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
}
.page-title[_ngcontent-ng-c411241488] {
  font-size: 32px;
  font-weight: 800;
  color: #0d2219;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c411241488] {
  color: #64748b;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.dashboard-modern-bg[_ngcontent-ng-c411241488] {
  background-color: #f8fafc;
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 32px 32px;
  position: relative;
  overflow: hidden;
}
.glass-card[_ngcontent-ng-c411241488] {
  background: rgba(255, 255, 255, 0.95);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border-radius: 16px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
}
.glass-card[_ngcontent-ng-c411241488]:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
  border-color: rgba(20, 184, 166, 0.3);
}
.ambient-glow[_ngcontent-ng-c411241488] {
  position: absolute;
  top: -10%;
  left: 10%;
  width: 600px;
  height: 600px;
  background:
    radial-gradient(
      circle,
      rgba(20, 184, 166, 0.08) 0%,
      rgba(248, 250, 252, 0) 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.btn-primary[_ngcontent-ng-c411241488] {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #1a4331;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}
.btn-primary[_ngcontent-ng-c411241488]:hover:not(:disabled) {
  background-color: #143426;
}
.btn-primary[_ngcontent-ng-c411241488]:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.btn-large[_ngcontent-ng-c411241488] {
  padding: 12px 24px;
  font-size: 15px;
}
.btn-icon[_ngcontent-ng-c411241488] {
  width: 20px;
  height: 20px;
}
.btn-outline[_ngcontent-ng-c411241488] {
  background: transparent;
  border: 1.5px dashed #14b8a6;
  color: #0f766e;
  padding: 10px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}
.btn-outline[_ngcontent-ng-c411241488]:hover {
  background: #f0fdfa;
  border-style: solid;
}
.btn-full[_ngcontent-ng-c411241488] {
  width: 100%;
}
.mt-2[_ngcontent-ng-c411241488] {
  margin-top: 16px;
}
.settings-grid[_ngcontent-ng-c411241488] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
@media (max-width: 1024px) {
  .settings-grid[_ngcontent-ng-c411241488] {
    grid-template-columns: 1fr;
  }
}
.settings-column[_ngcontent-ng-c411241488] {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.h-full[_ngcontent-ng-c411241488] {
  height: 100%;
  display: flex;
  flex-direction: column;
}
.content-card[_ngcontent-ng-c411241488] {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}
.card-header[_ngcontent-ng-c411241488] {
  padding: 20px 24px;
}
.card-header[_ngcontent-ng-c411241488]   h2[_ngcontent-ng-c411241488] {
  font-size: 18px;
  color: #1a4331;
  margin: 0 0 4px 0;
}
.border-bottom[_ngcontent-ng-c411241488] {
  border-bottom: 1px solid #f1f5f9;
}
.sub-text[_ngcontent-ng-c411241488] {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
}
.card-body[_ngcontent-ng-c411241488] {
  padding: 24px;
}
.bg-gray-50[_ngcontent-ng-c411241488] {
  background-color: #f8fafc;
  flex: 1;
}
.form-group[_ngcontent-ng-c411241488] {
  margin-bottom: 20px;
}
.form-row[_ngcontent-ng-c411241488] {
  display: flex;
  gap: 16px;
}
.half-width[_ngcontent-ng-c411241488] {
  flex: 1;
}
.full-width[_ngcontent-ng-c411241488] {
  flex: 2;
}
label[_ngcontent-ng-c411241488] {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #475569;
  margin-bottom: 8px;
}
.helper-text[_ngcontent-ng-c411241488] {
  font-size: 12px;
  color: #9ca3af;
  margin-top: 4px;
  display: inline-block;
}
.block[_ngcontent-ng-c411241488] {
  display: block;
}
.modern-input[_ngcontent-ng-c411241488], 
.modern-select[_ngcontent-ng-c411241488] {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  outline: none;
  transition: 0.2s;
  box-sizing: border-box;
}
.modern-input[_ngcontent-ng-c411241488]:focus, 
.modern-select[_ngcontent-ng-c411241488]:focus {
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
}
.toggle-group[_ngcontent-ng-c411241488] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-top: 1px solid #f1f5f9;
}
.toggle-label[_ngcontent-ng-c411241488] {
  margin-bottom: 0;
  font-size: 14px;
  color: #1f2937;
}
.switch[_ngcontent-ng-c411241488] {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  flex-shrink: 0;
}
.switch[_ngcontent-ng-c411241488]   input[_ngcontent-ng-c411241488] {
  opacity: 0;
  width: 0;
  height: 0;
}
.slider[_ngcontent-ng-c411241488] {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #cbd5e1;
  transition: .4s;
  border-radius: 34px;
}
.slider[_ngcontent-ng-c411241488]:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}
input[_ngcontent-ng-c411241488]:checked    + .slider[_ngcontent-ng-c411241488] {
  background-color: #14b8a6;
}
input[_ngcontent-ng-c411241488]:checked    + .slider[_ngcontent-ng-c411241488]:before {
  transform: translateX(20px);
}
.add-date-box[_ngcontent-ng-c411241488] {
  background: white;
  padding: 16px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  margin-bottom: 24px;
}
.add-date-box[_ngcontent-ng-c411241488]   h4[_ngcontent-ng-c411241488] {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #334155;
}
.date-list-header[_ngcontent-ng-c411241488] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.date-list-header[_ngcontent-ng-c411241488]   h3[_ngcontent-ng-c411241488] {
  margin: 0;
  font-size: 15px;
  color: #1e293b;
}
.badge[_ngcontent-ng-c411241488] {
  background: #e0f2fe;
  color: #0369a1;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}
.block-date-list[_ngcontent-ng-c411241488] {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.date-item[_ngcontent-ng-c411241488] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #f1f5f9;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.02);
}
.date-info[_ngcontent-ng-c411241488] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.date-calendar[_ngcontent-ng-c411241488] {
  width: 36px;
  height: 36px;
  background: #f0fdfa;
  color: #0f766e;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.calendar-icon[_ngcontent-ng-c411241488] {
  width: 20px;
  height: 20px;
}
.date-text[_ngcontent-ng-c411241488] {
  font-weight: 700;
  color: #1e293b;
  font-size: 14px;
}
.reason-text[_ngcontent-ng-c411241488] {
  font-size: 12px;
  color: #64748b;
}
.icon-btn[_ngcontent-ng-c411241488] {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: 0.2s;
  display: flex;
  align-items: center;
}
.icon-btn[_ngcontent-ng-c411241488]:hover {
  background: #fee2e2;
}
.text-red[_ngcontent-ng-c411241488] {
  color: #ef4444;
}
.empty-state[_ngcontent-ng-c411241488] {
  text-align: center;
  color: #94a3b8;
  font-style: italic;
  padding: 20px;
}
.h2-text[_ngcontent-ng-c411241488] {
  font-size: 14px;
  font-weight: 800;
  color: #0d2219;
  margin: 0 0 16px 0;
  text-transform: capitalize;
  position: relative;
}
.dark[_nghost-ng-c411241488]   .admin-layout[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .admin-layout[_ngcontent-ng-c411241488] {
  background:
    radial-gradient(
      circle at top right,
      #0a2d36 0%,
      #031317 50%,
      #020a0d 100%);
}
.dark[_nghost-ng-c411241488]   .main-content[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .main-content[_ngcontent-ng-c411241488] {
  background-color: transparent;
}
.dark[_nghost-ng-c411241488]   .ambient-glow[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .ambient-glow[_ngcontent-ng-c411241488] {
  background:
    radial-gradient(
      circle,
      rgba(45, 212, 191, 0.12) 0%,
      transparent 70%);
}
.dark[_nghost-ng-c411241488]   .dashboard-modern-bg[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .dashboard-modern-bg[_ngcontent-ng-c411241488] {
  background-image: radial-gradient(rgba(45, 212, 191, 0.12) 1.5px, transparent 1.5px);
}
.dark[_nghost-ng-c411241488]   .page-title[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .page-title[_ngcontent-ng-c411241488] {
  background:
    linear-gradient(
      135deg,
      #ffffff 40%,
      #a5f3fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}
.dark[_nghost-ng-c411241488]   .page-subtitle[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .page-subtitle[_ngcontent-ng-c411241488] {
  color: #94a3b8;
}
.dark[_nghost-ng-c411241488]   .h2-text[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .h2-text[_ngcontent-ng-c411241488] {
  background:
    linear-gradient(
      135deg,
      #ffffff 70%,
      #99f6e4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.dark[_nghost-ng-c411241488]   .sub-text[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .sub-text[_ngcontent-ng-c411241488] {
  color: #94a3b8;
}
.dark[_nghost-ng-c411241488]   label[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   label[_ngcontent-ng-c411241488] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c411241488]   .helper-text[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .helper-text[_ngcontent-ng-c411241488] {
  color: #64748b;
}
.dark[_nghost-ng-c411241488]   .glass-card[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .glass-card[_ngcontent-ng-c411241488] {
  background: rgba(9, 29, 36, 0.65);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(45, 212, 191, 0.15);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c411241488]   .glass-card[_ngcontent-ng-c411241488]:hover, .dark   [_nghost-ng-c411241488]   .glass-card[_ngcontent-ng-c411241488]:hover {
  border-color: rgba(45, 212, 191, 0.35);
}
.dark[_nghost-ng-c411241488]   .border-bottom[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .border-bottom[_ngcontent-ng-c411241488] {
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c411241488]   .bg-gray-50[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .bg-gray-50[_ngcontent-ng-c411241488] {
  background-color: rgba(9, 29, 36, 0.4);
}
.dark[_nghost-ng-c411241488]   .add-date-box[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .add-date-box[_ngcontent-ng-c411241488] {
  background: #091d24;
  border: 1px solid rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c411241488]   .add-date-box[_ngcontent-ng-c411241488]   h4[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .add-date-box[_ngcontent-ng-c411241488]   h4[_ngcontent-ng-c411241488] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c411241488]   .date-list-header[_ngcontent-ng-c411241488]   h3[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .date-list-header[_ngcontent-ng-c411241488]   h3[_ngcontent-ng-c411241488] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c411241488]   .date-item[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .date-item[_ngcontent-ng-c411241488] {
  background: #091d24;
  border: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c411241488]   .date-calendar[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .date-calendar[_ngcontent-ng-c411241488] {
  background: rgba(45, 212, 191, 0.1);
  color: #2dd4bf;
}
.dark[_nghost-ng-c411241488]   .date-text[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .date-text[_ngcontent-ng-c411241488] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c411241488]   .reason-text[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .reason-text[_ngcontent-ng-c411241488] {
  color: #94a3b8;
}
.dark[_nghost-ng-c411241488]   .modern-select[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .modern-select[_ngcontent-ng-c411241488] {
  background: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c411241488]   .modern-select[_ngcontent-ng-c411241488]:focus, .dark   [_nghost-ng-c411241488]   .modern-select[_ngcontent-ng-c411241488]:focus {
  border-color: #2dd4bf;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c411241488]   .badge[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .badge[_ngcontent-ng-c411241488] {
  background: rgba(45, 212, 191, 0.15);
  color: #2dd4bf;
}
.dark[_nghost-ng-c411241488]   .toggle-label[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .toggle-label[_ngcontent-ng-c411241488] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c411241488]   .toggle-group[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .toggle-group[_ngcontent-ng-c411241488] {
  border-top: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c411241488]   .slider[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .slider[_ngcontent-ng-c411241488] {
  background-color: #1e3e46;
}
.dark[_nghost-ng-c411241488]   input[_ngcontent-ng-c411241488]:checked    + .slider[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   input[_ngcontent-ng-c411241488]:checked    + .slider[_ngcontent-ng-c411241488] {
  background-color: #14b8a6;
}
.dark[_nghost-ng-c411241488]   .btn-primary[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .btn-primary[_ngcontent-ng-c411241488] {
  background: #2dd4bf;
  color: #020a0d;
}
.dark[_nghost-ng-c411241488]   .btn-primary[_ngcontent-ng-c411241488]:hover, .dark   [_nghost-ng-c411241488]   .btn-primary[_ngcontent-ng-c411241488]:hover {
  background: #22d3ee;
  box-shadow: 0 8px 20px rgba(34, 211, 238, 0.3);
}
.dark[_nghost-ng-c411241488]   .btn-outline[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .btn-outline[_ngcontent-ng-c411241488] {
  border: 1.5px dashed #2dd4bf;
  color: #2dd4bf;
}
.dark[_nghost-ng-c411241488]   .btn-outline[_ngcontent-ng-c411241488]:hover, .dark   [_nghost-ng-c411241488]   .btn-outline[_ngcontent-ng-c411241488]:hover {
  background: rgba(45, 212, 191, 0.1);
}
.dark[_nghost-ng-c411241488]   .icon-btn[_ngcontent-ng-c411241488]:hover, .dark   [_nghost-ng-c411241488]   .icon-btn[_ngcontent-ng-c411241488]:hover {
  background: rgba(239, 68, 68, 0.2);
}
.dark[_nghost-ng-c411241488]   .modern-input[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .modern-input[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .modern-input[_ngcontent-ng-c411241488] {
  background: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c411241488]   .modern-input[_ngcontent-ng-c411241488]:focus, .dark   [_nghost-ng-c411241488]   .modern-input[_ngcontent-ng-c411241488]:focus, 
html.dark[_ngcontent-ng-c411241488]   .modern-input[_ngcontent-ng-c411241488]:focus {
  border-color: #2dd4bf;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
}
.working-days-grid[_ngcontent-ng-c411241488] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 12px;
  margin-bottom: 12px;
}
.sr-only-checkbox[_ngcontent-ng-c411241488] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}
.day-checkbox[_ngcontent-ng-c411241488] {
  position: relative;
  display: block;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.day-pill-content[_ngcontent-ng-c411241488] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 14px;
  background: #f8fafc;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
}
.day-check-badge[_ngcontent-ng-c411241488] {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1.5px solid #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  background: white;
  flex-shrink: 0;
}
.check-svg[_ngcontent-ng-c411241488] {
  width: 11px;
  height: 11px;
  color: white;
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.2s ease;
}
.day-checkbox-label[_ngcontent-ng-c411241488] {
  font-size: 13.5px;
  font-weight: 700;
  color: #475569;
  transition: color 0.2s ease;
}
.day-checkbox[_ngcontent-ng-c411241488]:hover   .day-pill-content[_ngcontent-ng-c411241488] {
  border-color: #14b8a6;
  background: #f0fdfa;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(20, 184, 166, 0.12);
}
.day-checkbox[_ngcontent-ng-c411241488]:hover   .day-checkbox-label[_ngcontent-ng-c411241488] {
  color: #0f766e;
}
.day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], 
.day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-pill-content[_ngcontent-ng-c411241488] {
  background:
    linear-gradient(
      135deg,
      #f0fdfa 0%,
      #ccfbf1 100%);
  border-color: #0f766e;
  box-shadow: 0 4px 14px rgba(15, 118, 110, 0.18);
}
.day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], 
.day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-checkbox-label[_ngcontent-ng-c411241488] {
  color: #0f766e;
  font-weight: 800;
}
.day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], 
.day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-check-badge[_ngcontent-ng-c411241488] {
  background: #0f766e;
  border-color: #0f766e;
  box-shadow: 0 2px 6px rgba(15, 118, 110, 0.3);
}
.day-checkbox.is-selected[_ngcontent-ng-c411241488]   .check-svg[_ngcontent-ng-c411241488], 
.day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .check-svg[_ngcontent-ng-c411241488] {
  opacity: 1;
  transform: scale(1);
}
.dark[_nghost-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488] {
  background: #091d24 !important;
  border-color: rgba(45, 212, 191, 0.15) !important;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25) !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488] {
  background: #051419 !important;
  border-color: rgba(255, 255, 255, 0.15) !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-pill-content[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-pill-content[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-pill-content[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-pill-content[_ngcontent-ng-c411241488] {
  background: #0e2730 !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
  box-shadow: none !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-checkbox-label[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-checkbox-label[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-checkbox-label[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:hover   .day-checkbox-label[_ngcontent-ng-c411241488] {
  color: #e2e8f0 !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], 
.dark[_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-pill-content[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-pill-content[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-pill-content[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-pill-content[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-pill-content[_ngcontent-ng-c411241488] {
  background: rgba(15, 118, 110, 0.25) !important;
  border-color: rgba(45, 212, 191, 0.4) !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3) !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], 
.dark[_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-checkbox-label[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-checkbox-label[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-checkbox-label[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-checkbox-label[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-checkbox-label[_ngcontent-ng-c411241488] {
  color: #2dd4bf !important;
  font-weight: 700 !important;
  text-shadow: none !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], 
.dark[_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-check-badge[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-check-badge[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-check-badge[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .day-check-badge[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .day-check-badge[_ngcontent-ng-c411241488] {
  background: #0f766e !important;
  border-color: #0f766e !important;
  box-shadow: none !important;
}
.dark[_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .check-svg[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .check-svg[_ngcontent-ng-c411241488], 
.dark[_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .check-svg[_ngcontent-ng-c411241488], .dark   [_nghost-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .check-svg[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .check-svg[_ngcontent-ng-c411241488], 
html.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .check-svg[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox.is-selected[_ngcontent-ng-c411241488]   .check-svg[_ngcontent-ng-c411241488], 
body.dark[_ngcontent-ng-c411241488]   .day-checkbox[_ngcontent-ng-c411241488]:has(input:checked)   .check-svg[_ngcontent-ng-c411241488] {
  color: #ffffff !important;
  opacity: 1 !important;
  transform: scale(1) !important;
}
@media (max-width: 1024px) {
  .dashboard-wrapper[_ngcontent-ng-c411241488] {
    padding: 24px 32px;
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c411241488] {
    padding: 20px 16px;
  }
  .page-title[_ngcontent-ng-c411241488] {
    font-size: 26px;
  }
  .dashboard-header[_ngcontent-ng-c411241488] {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    margin-bottom: 24px;
  }
  .flex-between[_ngcontent-ng-c411241488] {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .btn-large[_ngcontent-ng-c411241488] {
    width: 100%;
    justify-content: center;
  }
  .form-row[_ngcontent-ng-c411241488] {
    flex-direction: column;
    gap: 12px;
  }
  .half-width[_ngcontent-ng-c411241488], 
   .full-width[_ngcontent-ng-c411241488] {
    width: 100%;
  }
}
/*# sourceMappingURL=/system-settings.css.map */</style><style ng-app-id="ng">
.sidebar[_ngcontent-ng-c578586610] {
  width: 260px;
  background-color: #0B191E;
  color: white;
  display: flex;
  flex-direction: column;
  box-shadow: 4px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
}
.sidebar-header[_ngcontent-ng-c578586610] {
  padding: 32px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
}
.brand-icon[_ngcontent-ng-c578586610] {
  width: 48px;
  height: 48px;
  background:
    linear-gradient(
      135deg,
      #14b8a6,
      #115e59);
  color: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  margin: 0 auto 12px auto;
  box-shadow: 0 4px 12px rgba(20, 184, 166, 0.3);
}
.sidebar-header[_ngcontent-ng-c578586610]   h2[_ngcontent-ng-c578586610] {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.role-badge[_ngcontent-ng-c578586610] {
  display: inline-block;
  margin-top: 8px;
  background-color: rgba(20, 184, 166, 0.2);
  color: #5eead4;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.sidebar-nav[_ngcontent-ng-c578586610] {
  flex: 1;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.sidebar-nav[_ngcontent-ng-c578586610]::-webkit-scrollbar {
  display: none;
}
.nav-item[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: #9ca3af;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
}
.nav-icon[_ngcontent-ng-c578586610] {
  width: 20px;
  height: 20px;
}
.nav-item[_ngcontent-ng-c578586610]:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: white;
}
.nav-item.active[_ngcontent-ng-c578586610] {
  background-color: rgba(15, 118, 110, 0.15);
  color: white;
  border-left: 4px solid #0F766E;
}
.notif-sidebar-container[_ngcontent-ng-c578586610] {
  position: relative;
  width: 100%;
}
.notif-nav-btn[_ngcontent-ng-c578586610] {
  width: 100%;
  background: transparent;
  border: none;
  cursor: pointer;
  justify-content: space-between;
  text-align: left;
}
.notif-left[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.notif-sidebar-badge[_ngcontent-ng-c578586610] {
  background:
    linear-gradient(
      135deg,
      #ef4444,
      #dc2626);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.4);
}
.notif-sidebar-off[_ngcontent-ng-c578586610] {
  font-size: 11px;
  font-weight: 600;
  color: #6b7280;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}
.drawer-backdrop[_ngcontent-ng-c578586610] {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.45);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  z-index: 9998;
  animation: _ngcontent-ng-c578586610_fadeInBackdrop 0.25s ease-out forwards;
}
@keyframes _ngcontent-ng-c578586610_fadeInBackdrop {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.quick-drawer-panel[_ngcontent-ng-c578586610] {
  position: fixed;
  top: 0;
  right: 0;
  width: 420px;
  max-width: 90vw;
  height: 100vh;
  background: #ffffff;
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.25);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  color: #1e293b;
  box-sizing: border-box;
}
.quick-drawer-panel.open[_ngcontent-ng-c578586610] {
  transform: translateX(0);
}
.drawer-header[_ngcontent-ng-c578586610] {
  padding: 20px 24px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.title-with-badge[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 10px;
}
.drawer-title-area[_ngcontent-ng-c578586610]   h3[_ngcontent-ng-c578586610] {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  color: #0B191E;
}
.drawer-subtitle[_ngcontent-ng-c578586610] {
  margin: 3px 0 0 0;
  font-size: 12.5px;
  color: #64748b;
  font-weight: 500;
}
.drawer-header-actions[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 14px;
}
.drawer-close-btn[_ngcontent-ng-c578586610] {
  background: transparent;
  border: none;
  font-size: 24px;
  color: #94a3b8;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.drawer-close-btn[_ngcontent-ng-c578586610]:hover {
  color: #ef4444;
  background: #fef2f2;
}
.notif-switch-box[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.switch-label[_ngcontent-ng-c578586610] {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.toggle-pill[_ngcontent-ng-c578586610] {
  width: 36px;
  height: 20px;
  background-color: #cbd5e1;
  border-radius: 999px;
  padding: 2px;
  transition: background-color 0.25s ease;
  display: flex;
  align-items: center;
}
.toggle-pill.on[_ngcontent-ng-c578586610] {
  background-color: #0f766e;
}
.toggle-thumb[_ngcontent-ng-c578586610] {
  width: 16px;
  height: 16px;
  background-color: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  transition: transform 0.25s ease;
}
.toggle-pill.on[_ngcontent-ng-c578586610]   .toggle-thumb[_ngcontent-ng-c578586610] {
  transform: translateX(16px);
}
.unread-pill[_ngcontent-ng-c578586610] {
  font-size: 11px;
  font-weight: 700;
  background: #ccfbf1;
  color: #0f766e;
  padding: 2px 8px;
  border-radius: 12px;
}
.drawer-actions-bar[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 24px;
  background: #ffffff;
  border-bottom: 1px solid #f1f5f9;
}
.total-count-lbl[_ngcontent-ng-c578586610] {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.mark-read-btn[_ngcontent-ng-c578586610] {
  background: transparent;
  border: none;
  color: #0F766E;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}
.mark-read-btn[_ngcontent-ng-c578586610]:hover:not(:disabled) {
  color: #115e59;
  text-decoration: underline;
}
.mark-read-btn[_ngcontent-ng-c578586610]:disabled {
  color: #cbd5e1;
  cursor: not-allowed;
}
.drawer-body[_ngcontent-ng-c578586610] {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}
.time-group-section[_ngcontent-ng-c578586610] {
  margin-bottom: 24px;
}
.group-section-title[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 800;
  color: #0F766E;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  padding-bottom: 8px;
  margin-bottom: 12px;
  border-bottom: 1.5px solid rgba(15, 118, 110, 0.15);
}
.group-count[_ngcontent-ng-c578586610] {
  background: rgba(15, 118, 110, 0.1);
  color: #0F766E;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
}
.drawer-notif-card[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  margin-bottom: 12px;
  position: relative;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  cursor: pointer;
}
.drawer-notif-card[_ngcontent-ng-c578586610]:hover {
  background: #f8fafc;
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
  border-color: #cbd5e1;
}
.drawer-notif-card.unread[_ngcontent-ng-c578586610] {
  background: #f0fdfa;
  border-left: 4px solid #0F766E;
  border-color: rgba(15, 118, 110, 0.3);
}
.card-left[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  align-self: center;
}
.card-status-badge[_ngcontent-ng-c578586610] {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card-status-badge[_ngcontent-ng-c578586610]   svg[_ngcontent-ng-c578586610], 
.card-status-badge[_ngcontent-ng-c578586610]   .type-svg[_ngcontent-ng-c578586610] {
  width: 22px;
  height: 22px;
  display: block;
  margin: auto;
}
.card-status-badge.user[_ngcontent-ng-c578586610] {
  background:
    linear-gradient(
      135deg,
      #ccfbf1 0%,
      #99f6e4 100%);
  color: #0f766e;
  border: 1.5px solid #5eead4;
  box-shadow: 0 4px 12px rgba(20, 184, 166, 0.2);
}
.card-status-badge.consultation[_ngcontent-ng-c578586610] {
  background:
    linear-gradient(
      135deg,
      #dcfce7 0%,
      #a7f3d0 100%);
  color: #047857;
  border: 1.5px solid #6ee7b7;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
}
.card-status-badge.attendance[_ngcontent-ng-c578586610] {
  background:
    linear-gradient(
      135deg,
      #fee2e2 0%,
      #fecdd3 100%);
  color: #dc2626;
  border: 1.5px solid #fda4af;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
}
.card-status-badge.broadcast[_ngcontent-ng-c578586610] {
  background:
    linear-gradient(
      135deg,
      #ede9fe 0%,
      #ddd6fe 100%);
  color: #7c3aed;
  border: 1.5px solid #c4b5fd;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
}
.card-status-badge.system[_ngcontent-ng-c578586610] {
  background:
    linear-gradient(
      135deg,
      #e0f2fe 0%,
      #bae6fd 100%);
  color: #0284c7;
  border: 1.5px solid #7dd3fc;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.2);
}
.card-content[_ngcontent-ng-c578586610] {
  flex: 1;
  min-width: 0;
}
.card-meta[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.card-title[_ngcontent-ng-c578586610] {
  font-size: 14px;
  font-weight: 700;
  color: #0B191E;
}
.card-time[_ngcontent-ng-c578586610] {
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
  white-space: nowrap;
}
.card-msg[_ngcontent-ng-c578586610] {
  font-size: 12.5px;
  color: #334155;
  line-height: 1.5;
  margin: 0 0 10px 0;
}
.card-actions-row[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.mini-btn[_ngcontent-ng-c578586610] {
  padding: 5px 12px;
  border-radius: 8px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.mini-btn.view-btn[_ngcontent-ng-c578586610] {
  background: #f1f5f9;
  color: #0F766E;
  border: 1px solid #cbd5e1;
}
.mini-btn.view-btn[_ngcontent-ng-c578586610]:hover {
  background: rgba(15, 118, 110, 0.1);
  color: #0F766E;
  border-color: #0F766E;
}
.dismiss-btn[_ngcontent-ng-c578586610] {
  background: transparent;
  border: none;
  color: #cbd5e1;
  font-size: 18px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: color 0.2s;
}
.dismiss-btn[_ngcontent-ng-c578586610]:hover {
  color: #ef4444;
}
.drawer-empty-state[_ngcontent-ng-c578586610] {
  text-align: center;
  padding: 48px 20px;
}
.drawer-empty-state[_ngcontent-ng-c578586610]   h4[_ngcontent-ng-c578586610] {
  font-weight: 800;
  font-size: 16px;
  color: #0B191E;
  margin: 12px 0 6px;
}
.drawer-empty-state[_ngcontent-ng-c578586610]   p[_ngcontent-ng-c578586610] {
  font-size: 13px;
  color: #64748b;
  margin: 0 0 16px;
}
.enable-notif-btn[_ngcontent-ng-c578586610] {
  background: #0f766e;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s;
}
.enable-notif-btn[_ngcontent-ng-c578586610]:hover {
  background: #115e59;
}
.sidebar-footer[_ngcontent-ng-c578586610] {
  padding: 24px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background-color: #0B191E;
  margin-top: auto;
  z-index: 50;
}
.theme-toggle-nav-btn[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  background-color: transparent;
  color: #9ca3af;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 8px;
}
.theme-toggle-nav-btn[_ngcontent-ng-c578586610]:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: white;
}
.logout-btn[_ngcontent-ng-c578586610] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 12px;
  background-color: transparent;
  color: #ef4444;
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.logout-btn[_ngcontent-ng-c578586610]:hover {
  background-color: rgba(239, 68, 68, 0.1);
}
.dark[_nghost-ng-c578586610]   .sidebar[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .sidebar[_ngcontent-ng-c578586610] {
  background-color: #0B191E;
}
.dark[_nghost-ng-c578586610]   .sidebar-footer[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .sidebar-footer[_ngcontent-ng-c578586610] {
  background-color: #0B191E;
}
.dark[_nghost-ng-c578586610]   .nav-item.active[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .nav-item.active[_ngcontent-ng-c578586610] {
  background-color: rgba(45, 212, 191, 0.1);
  color: #2dd4bf;
  border-left: 4px solid #2dd4bf;
  box-shadow: inset 4px 0 12px rgba(45, 212, 191, 0.05);
}
.dark[_nghost-ng-c578586610]   .nav-item[_ngcontent-ng-c578586610]:hover, .dark   [_nghost-ng-c578586610]   .nav-item[_ngcontent-ng-c578586610]:hover {
  color: #2dd4bf;
}
.dark[_nghost-ng-c578586610]   .quick-drawer-panel[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .quick-drawer-panel[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .quick-drawer-panel[_ngcontent-ng-c578586610] {
  background: #091d24 !important;
  color: #f8fafc !important;
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.75) !important;
}
.dark[_nghost-ng-c578586610]   .drawer-header[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-header[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-header[_ngcontent-ng-c578586610] {
  background: #051419 !important;
  border-bottom-color: rgba(45, 212, 191, 0.18) !important;
}
.dark[_nghost-ng-c578586610]   .drawer-title-area[_ngcontent-ng-c578586610]   h3[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-title-area[_ngcontent-ng-c578586610]   h3[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-title-area[_ngcontent-ng-c578586610]   h3[_ngcontent-ng-c578586610] {
  color: #ffffff !important;
}
.dark[_nghost-ng-c578586610]   .drawer-subtitle[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-subtitle[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-subtitle[_ngcontent-ng-c578586610] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .unread-pill[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .unread-pill[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .unread-pill[_ngcontent-ng-c578586610] {
  background: rgba(45, 212, 191, 0.2) !important;
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c578586610]   .switch-label[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .switch-label[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .switch-label[_ngcontent-ng-c578586610] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .toggle-pill[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .toggle-pill[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .toggle-pill[_ngcontent-ng-c578586610] {
  background-color: #334155 !important;
}
.dark[_nghost-ng-c578586610]   .toggle-pill.on[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .toggle-pill.on[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .toggle-pill.on[_ngcontent-ng-c578586610] {
  background-color: #2dd4bf !important;
}
.dark[_nghost-ng-c578586610]   .toggle-pill.on[_ngcontent-ng-c578586610]   .toggle-thumb[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .toggle-pill.on[_ngcontent-ng-c578586610]   .toggle-thumb[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .toggle-pill.on[_ngcontent-ng-c578586610]   .toggle-thumb[_ngcontent-ng-c578586610] {
  background-color: #051419 !important;
}
.dark[_nghost-ng-c578586610]   .drawer-close-btn[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-close-btn[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-close-btn[_ngcontent-ng-c578586610] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .drawer-close-btn[_ngcontent-ng-c578586610]:hover, .dark   [_nghost-ng-c578586610]   .drawer-close-btn[_ngcontent-ng-c578586610]:hover, 
html.dark[_ngcontent-ng-c578586610]   .drawer-close-btn[_ngcontent-ng-c578586610]:hover {
  color: #f87171 !important;
  background: rgba(239, 68, 68, 0.18) !important;
}
.dark[_nghost-ng-c578586610]   .drawer-actions-bar[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-actions-bar[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-actions-bar[_ngcontent-ng-c578586610] {
  background: #091d24 !important;
  border-bottom-color: rgba(45, 212, 191, 0.12) !important;
}
.dark[_nghost-ng-c578586610]   .total-count-lbl[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .total-count-lbl[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .total-count-lbl[_ngcontent-ng-c578586610] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .mark-read-btn[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .mark-read-btn[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .mark-read-btn[_ngcontent-ng-c578586610] {
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c578586610]   .mark-read-btn[_ngcontent-ng-c578586610]:hover:not(:disabled), .dark   [_nghost-ng-c578586610]   .mark-read-btn[_ngcontent-ng-c578586610]:hover:not(:disabled), 
html.dark[_ngcontent-ng-c578586610]   .mark-read-btn[_ngcontent-ng-c578586610]:hover:not(:disabled) {
  color: #5eead4 !important;
}
.dark[_nghost-ng-c578586610]   .group-section-title[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .group-section-title[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .group-section-title[_ngcontent-ng-c578586610] {
  color: #2dd4bf !important;
  border-bottom-color: rgba(45, 212, 191, 0.25) !important;
}
.dark[_nghost-ng-c578586610]   .group-count[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .group-count[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .group-count[_ngcontent-ng-c578586610] {
  background: rgba(45, 212, 191, 0.15) !important;
  color: #5eead4 !important;
}
.dark[_nghost-ng-c578586610]   .drawer-notif-card[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-notif-card[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-notif-card[_ngcontent-ng-c578586610] {
  background: rgba(5, 20, 25, 0.8) !important;
  border-color: rgba(45, 212, 191, 0.18) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3) !important;
}
.dark[_nghost-ng-c578586610]   .drawer-notif-card[_ngcontent-ng-c578586610]:hover, .dark   [_nghost-ng-c578586610]   .drawer-notif-card[_ngcontent-ng-c578586610]:hover, 
html.dark[_ngcontent-ng-c578586610]   .drawer-notif-card[_ngcontent-ng-c578586610]:hover {
  background: rgba(9, 29, 36, 0.95) !important;
  border-color: rgba(45, 212, 191, 0.35) !important;
}
.dark[_nghost-ng-c578586610]   .drawer-notif-card.unread[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-notif-card.unread[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-notif-card.unread[_ngcontent-ng-c578586610] {
  background: #0c272e !important;
  border-left-color: #2dd4bf !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c578586610]   .card-title[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .card-title[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .card-title[_ngcontent-ng-c578586610] {
  color: #ffffff !important;
}
.dark[_nghost-ng-c578586610]   .card-time[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .card-time[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .card-time[_ngcontent-ng-c578586610] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .card-msg[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .card-msg[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .card-msg[_ngcontent-ng-c578586610] {
  color: #cbd5e1 !important;
}
.dark[_nghost-ng-c578586610]   .mini-btn.view-btn[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .mini-btn.view-btn[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .mini-btn.view-btn[_ngcontent-ng-c578586610] {
  background: #051419 !important;
  color: #2dd4bf !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c578586610]   .mini-btn.view-btn[_ngcontent-ng-c578586610]:hover, .dark   [_nghost-ng-c578586610]   .mini-btn.view-btn[_ngcontent-ng-c578586610]:hover, 
html.dark[_ngcontent-ng-c578586610]   .mini-btn.view-btn[_ngcontent-ng-c578586610]:hover {
  background: rgba(45, 212, 191, 0.15) !important;
  color: #5eead4 !important;
  border-color: #2dd4bf !important;
}
.dark[_nghost-ng-c578586610]   .dismiss-btn[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .dismiss-btn[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .dismiss-btn[_ngcontent-ng-c578586610] {
  color: #64748b !important;
}
.dark[_nghost-ng-c578586610]   .dismiss-btn[_ngcontent-ng-c578586610]:hover, .dark   [_nghost-ng-c578586610]   .dismiss-btn[_ngcontent-ng-c578586610]:hover, 
html.dark[_ngcontent-ng-c578586610]   .dismiss-btn[_ngcontent-ng-c578586610]:hover {
  color: #f87171 !important;
}
.dark[_nghost-ng-c578586610]   .empty-icon-wrap[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .empty-icon-wrap[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .empty-icon-wrap[_ngcontent-ng-c578586610] {
  background: #051419 !important;
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .drawer-empty-state[_ngcontent-ng-c578586610]   h4[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-empty-state[_ngcontent-ng-c578586610]   h4[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-empty-state[_ngcontent-ng-c578586610]   h4[_ngcontent-ng-c578586610] {
  color: #ffffff !important;
}
.dark[_nghost-ng-c578586610]   .drawer-empty-state[_ngcontent-ng-c578586610]   p[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .drawer-empty-state[_ngcontent-ng-c578586610]   p[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .drawer-empty-state[_ngcontent-ng-c578586610]   p[_ngcontent-ng-c578586610] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c578586610]   .enable-notif-btn[_ngcontent-ng-c578586610], .dark   [_nghost-ng-c578586610]   .enable-notif-btn[_ngcontent-ng-c578586610], 
html.dark[_ngcontent-ng-c578586610]   .enable-notif-btn[_ngcontent-ng-c578586610] {
  background: #2dd4bf !important;
  color: #020a0d !important;
  font-weight: 800 !important;
}
.dark[_nghost-ng-c578586610]   .enable-notif-btn[_ngcontent-ng-c578586610]:hover, .dark   [_nghost-ng-c578586610]   .enable-notif-btn[_ngcontent-ng-c578586610]:hover, 
html.dark[_ngcontent-ng-c578586610]   .enable-notif-btn[_ngcontent-ng-c578586610]:hover {
  background: #14b8a6 !important;
  color: #ffffff !important;
}
@media (max-width: 1024px) {
  .sidebar[_ngcontent-ng-c578586610] {
    width: 72px;
  }
  .sidebar-header[_ngcontent-ng-c578586610] {
    padding: 20px 0;
  }
  .sidebar-header[_ngcontent-ng-c578586610]   h2[_ngcontent-ng-c578586610], 
   .role-badge[_ngcontent-ng-c578586610] {
    display: none !important;
  }
  .nav-item[_ngcontent-ng-c578586610] {
    font-size: 0 !important;
    justify-content: center;
    padding: 12px 0;
    gap: 0;
  }
  .notif-sidebar-badge[_ngcontent-ng-c578586610], 
   .notif-sidebar-off[_ngcontent-ng-c578586610] {
    position: absolute;
    top: 4px;
    right: 8px;
  }
  .sidebar-footer[_ngcontent-ng-c578586610] {
    padding: 16px 8px;
  }
  .logout-btn[_ngcontent-ng-c578586610] {
    font-size: 0 !important;
    padding: 12px;
    justify-content: center;
  }
  .theme-toggle-nav-btn[_ngcontent-ng-c578586610] {
    justify-content: center;
    padding: 12px 0;
    gap: 0;
  }
  .theme-toggle-nav-btn[_ngcontent-ng-c578586610]   span[_ngcontent-ng-c578586610] {
    display: none !important;
  }
}
@media (max-width: 768px) {
  .sidebar[_ngcontent-ng-c578586610] {
    width: 60px;
  }
  .sidebar-footer[_ngcontent-ng-c578586610] {
    width: 60px;
  }
}
/*# sourceMappingURL=/sidebar.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","input","compositionstart","compositionend","change"],["blur"]);</script>
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-system-settings _nghost-ng-c411241488="" ngh="1"><div _ngcontent-ng-c411241488="" class="admin-layout"><app-sidebar _ngcontent-ng-c411241488="" _nghost-ng-c578586610="" ngh="0"><aside _ngcontent-ng-c578586610="" class="sidebar"><div _ngcontent-ng-c578586610="" class="sidebar-header"><div _ngcontent-ng-c578586610="" class="brand-icon">AL</div><h2 _ngcontent-ng-c578586610="">ALCAS</h2><span _ngcontent-ng-c578586610="" class="role-badge">Admin</span></div><nav _ngcontent-ng-c578586610="" class="sidebar-nav"><a _ngcontent-ng-c578586610="" routerlink="/admin" routerlinkactive="active" class="nav-item" href="/admin" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c578586610="">Overview</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/users" routerlinkactive="active" class="nav-item" href="/admin/users" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c578586610="">User Management</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/logs" routerlinkactive="active" class="nav-item" href="/admin/logs" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c578586610="">Consultation Logs</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/attendance" routerlinkactive="active" class="nav-item" href="/admin/attendance" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg><span _ngcontent-ng-c578586610="">Attendance Tracking</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/analytics" routerlinkactive="active" class="nav-item" href="/admin/analytics" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c578586610="">Analytics &amp; Reports</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/broadcasts" routerlinkactive="active" class="nav-item" href="/admin/broadcasts" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg><span _ngcontent-ng-c578586610="">Announcements</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/settings" routerlinkactive="active" class="nav-item active" href="/admin/settings" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span _ngcontent-ng-c578586610="">System Settings</span></a><div _ngcontent-ng-c578586610="" class="notif-sidebar-container"><button _ngcontent-ng-c578586610="" title="Toggle Quick Drawer Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="notif-left"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c578586610="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c578586610="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c578586610="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c578586610="" class="sidebar-footer"><button _ngcontent-ng-c578586610="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c578586610="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c578586610="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="drawer-header"><div _ngcontent-ng-c578586610="" class="drawer-title-area"><div _ngcontent-ng-c578586610="" class="title-with-badge"><h3 _ngcontent-ng-c578586610="">Notifications</h3><!--container--></div><p _ngcontent-ng-c578586610="" class="drawer-subtitle">System alerts, user signups, and consultation activities</p></div><div _ngcontent-ng-c578586610="" class="drawer-header-actions"><div _ngcontent-ng-c578586610="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c578586610="" class="switch-label">On</span><div _ngcontent-ng-c578586610="" class="toggle-pill on"><span _ngcontent-ng-c578586610="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c578586610="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><!--container--><div _ngcontent-ng-c578586610="" class="drawer-body"><!--container--><div _ngcontent-ng-c578586610="" class="drawer-empty-state"><div _ngcontent-ng-c578586610="" class="empty-icon-wrap"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c578586610="">All Caught Up!</h4><p _ngcontent-ng-c578586610="">You have no pending admin notifications at the moment.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div></app-sidebar><main _ngcontent-ng-c411241488="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c411241488="" class="ambient-glow"></div><div _ngcontent-ng-c411241488="" class="dashboard-wrapper relative z-10"><div _ngcontent-ng-c411241488="" class="dashboard-header flex-between"><div _ngcontent-ng-c411241488=""><h1 _ngcontent-ng-c411241488="" class="page-title">System Settings</h1><p _ngcontent-ng-c411241488="" class="page-subtitle">Configure global rules, academic dates, and booking constraints.</p></div><button _ngcontent-ng-c411241488="" class="btn-primary btn-large" jsaction="click:;"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="btn-icon"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"></path></svg><!--container--> Save Configuration </button></div><div _ngcontent-ng-c411241488="" class="settings-grid"><div _ngcontent-ng-c411241488="" class="settings-column"><div _ngcontent-ng-c411241488="" class="content-card glass-card"><div _ngcontent-ng-c411241488="" class="card-header border-bottom"><h2 _ngcontent-ng-c411241488="" class="h2-text">Academic Calendar</h2><p _ngcontent-ng-c411241488="" class="sub-text">Define the active semester boundaries.</p></div><div _ngcontent-ng-c411241488="" class="card-body"><div _ngcontent-ng-c411241488="" class="form-group"><label _ngcontent-ng-c411241488="">Semester Name</label><input _ngcontent-ng-c411241488="" type="text" placeholder="e.g., Semester A232" class="modern-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c411241488="" class="form-row"><div _ngcontent-ng-c411241488="" class="form-group half-width"><label _ngcontent-ng-c411241488="">Start Date</label><input _ngcontent-ng-c411241488="" type="date" class="modern-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c411241488="" class="form-group half-width"><label _ngcontent-ng-c411241488="">End Date</label><input _ngcontent-ng-c411241488="" type="date" class="modern-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div></div></div></div><div _ngcontent-ng-c411241488="" class="content-card glass-card"><div _ngcontent-ng-c411241488="" class="card-header border-bottom"><h2 _ngcontent-ng-c411241488="" class="h2-text">Working Days</h2><p _ngcontent-ng-c411241488="" class="sub-text"> Select the days when the institution operates and consultations can be scheduled. </p></div><div _ngcontent-ng-c411241488="" class="card-body"><div _ngcontent-ng-c411241488="" class="working-days-grid"><label _ngcontent-ng-c411241488="" class="day-checkbox"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="SUNDAY" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Sunday</span></div></label><label _ngcontent-ng-c411241488="" class="day-checkbox is-selected"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="MONDAY" checked="" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Monday</span></div></label><label _ngcontent-ng-c411241488="" class="day-checkbox is-selected"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="TUESDAY" checked="" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Tuesday</span></div></label><label _ngcontent-ng-c411241488="" class="day-checkbox is-selected"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="WEDNESDAY" checked="" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Wednesday</span></div></label><label _ngcontent-ng-c411241488="" class="day-checkbox is-selected"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="THURSDAY" checked="" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Thursday</span></div></label><label _ngcontent-ng-c411241488="" class="day-checkbox is-selected"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="FRIDAY" checked="" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Friday</span></div></label><label _ngcontent-ng-c411241488="" class="day-checkbox"><input _ngcontent-ng-c411241488="" type="checkbox" class="sr-only-checkbox" value="SATURDAY" jsaction="change:;"><div _ngcontent-ng-c411241488="" class="day-pill-content"><span _ngcontent-ng-c411241488="" class="day-check-badge"><svg _ngcontent-ng-c411241488="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="check-svg"><path _ngcontent-ng-c411241488="" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg></span><span _ngcontent-ng-c411241488="" class="day-checkbox-label">Saturday</span></div></label><!--container--></div><small _ngcontent-ng-c411241488="" class="helper-text block mt-2"> Non-working days will not be available for consultation booking. </small></div></div><div _ngcontent-ng-c411241488="" class="content-card glass-card"><div _ngcontent-ng-c411241488="" class="card-header border-bottom"><h2 _ngcontent-ng-c411241488="" class="h2-text">Booking Constraints</h2><p _ngcontent-ng-c411241488="" class="sub-text">Rules applied to all students and lecturers globally.</p></div><div _ngcontent-ng-c411241488="" class="card-body"><div _ngcontent-ng-c411241488="" class="form-group"><label _ngcontent-ng-c411241488="">Default Slot Duration (Minutes)</label><select _ngcontent-ng-c411241488="" class="modern-select ng-untouched ng-pristine ng-valid" jsaction="change:;blur:;"><option _ngcontent-ng-c411241488="" value="0: 15">15 Minutes</option><option _ngcontent-ng-c411241488="" value="1: 20">20 Minutes</option><option _ngcontent-ng-c411241488="" value="2: 30">30 Minutes (Recommended)</option><option _ngcontent-ng-c411241488="" value="3: 60">60 Minutes</option></select></div><div _ngcontent-ng-c411241488="" class="form-group"><label _ngcontent-ng-c411241488="">Max Active Bookings Per Student</label><input _ngcontent-ng-c411241488="" type="number" min="1" max="10" class="modern-input ng-untouched ng-pristine ng-valid" value="3" jsaction="input:;blur:;compositionstart:;compositionend:;"><small _ngcontent-ng-c411241488="" class="helper-text">Prevents students from hoarding available slots.</small></div><div _ngcontent-ng-c411241488="" class="toggle-group"><div _ngcontent-ng-c411241488=""><label _ngcontent-ng-c411241488="" class="toggle-label">Require Booking Reason</label><small _ngcontent-ng-c411241488="" class="helper-text block">Students must type a reason before submitting.</small></div><label _ngcontent-ng-c411241488="" class="switch"><input _ngcontent-ng-c411241488="" type="checkbox" class="ng-untouched ng-pristine ng-valid" checked="" jsaction="change:;blur:;"><span _ngcontent-ng-c411241488="" class="slider round"></span></label></div></div></div></div><div _ngcontent-ng-c411241488="" class="settings-column"><div _ngcontent-ng-c411241488="" class="content-card glass-card"><div _ngcontent-ng-c411241488="" class="card-header border-bottom"><h2 _ngcontent-ng-c411241488="" class="h2-text">Global Block-out Dates</h2><p _ngcontent-ng-c411241488="" class="sub-text">System will disable booking on these specific dates.</p></div><div _ngcontent-ng-c411241488="" class="card-body bg-gray-50"><div _ngcontent-ng-c411241488="" class="add-date-box"><h4 _ngcontent-ng-c411241488="">Add Holiday or Break</h4><div _ngcontent-ng-c411241488="" class="form-row"><input _ngcontent-ng-c411241488="" type="date" class="modern-input half-width ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"><input _ngcontent-ng-c411241488="" type="text" placeholder="Reason (e.g., Public Holiday)" class="modern-input full-width ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><button _ngcontent-ng-c411241488="" class="btn-outline btn-full mt-2" jsaction="click:;">+ Add Date</button></div><div _ngcontent-ng-c411241488="" class="date-list-header"><h3 _ngcontent-ng-c411241488="">Configured Dates</h3><span _ngcontent-ng-c411241488="" class="badge">0 Total</span></div><div _ngcontent-ng-c411241488="" class="empty-state"> No block-out dates configured. </div><!--container--><ul _ngcontent-ng-c411241488="" class="block-date-list"><!--container--></ul></div></div></div></div></div></main></div></app-system-settings><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"52":"t6","53":"t7","55":"t8","56":"t9","63":"t10","70":"t11","81":"t12","83":"t13","84":"t14"},"c":{"52":[],"53":[],"55":[{"i":"t8","r":3,"e":{"0":2}}],"56":[],"63":[],"70":[],"81":[],"83":[],"84":[{"i":"t14","r":5,"e":{"0":4},"t":{"1":"t15","2":"t16","3":"t17"},"c":{"1":[{"i":"t15","r":1}],"2":[],"3":[]}}]}},{"t":{"12":"t18","44":"t19","102":"t20","104":"t21"},"c":{"12":[{"i":"t18","r":1}],"44":[{"i":"t19","r":1,"x":7}],"102":[{"i":"t20","r":1}],"104":[]}},{"c":{"0":[{"i":"c411241488","r":1}]}}]}</script></body></html>`;