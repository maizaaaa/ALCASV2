export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.lecturer-layout[_ngcontent-ng-c2112215673] {
  display: flex;
  min-height: 100vh;
  font-family: "Plus Jakarta Sans", sans-serif;
  position: relative;
}
.main-content[_ngcontent-ng-c2112215673] {
  flex: 1;
  overflow-y: auto;
  min-width: 0;
  position: relative;
}
.dashboard-modern-bg[_ngcontent-ng-c2112215673] {
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 24px 24px;
}
.dashboard-wrapper[_ngcontent-ng-c2112215673] {
  padding: 32px 40px;
  min-height: 100vh;
  font-family: "Plus Jakarta Sans", sans-serif;
  color: #1f2937;
  position: relative;
  z-index: 1;
  max-width: 1600px;
  margin: 0 auto;
}
.flex-between[_ngcontent-ng-c2112215673] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
}
.page-title[_ngcontent-ng-c2112215673] {
  font-size: 32px;
  font-weight: 800;
  color: #0B191E;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c2112215673] {
  color: #64748b;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.btn-primary[_ngcontent-ng-c2112215673] {
  background-color: #0F766E;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(15, 118, 110, 0.2);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-primary[_ngcontent-ng-c2112215673]:hover {
  background-color: #115e59;
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(15, 118, 110, 0.3);
}
.weekly-planner[_ngcontent-ng-c2112215673] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  align-items: start;
}
.glass-card.day-column[_ngcontent-ng-c2112215673] {
  background: rgba(255, 255, 255, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(15, 118, 110, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  min-height: 520px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.glass-card.day-column[_ngcontent-ng-c2112215673]:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.12);
}
.day-header[_ngcontent-ng-c2112215673] {
  padding: 16px;
  text-align: center;
  border-bottom: 2px solid rgba(15, 118, 110, 0.12);
  background-color: rgba(248, 250, 252, 0.8);
}
.day-header[_ngcontent-ng-c2112215673]   h3[_ngcontent-ng-c2112215673] {
  margin: 0;
  font-size: 14px;
  font-weight: 800;
  color: #0F766E;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.day-slots[_ngcontent-ng-c2112215673] {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}
.empty-day[_ngcontent-ng-c2112215673] {
  text-align: center;
  font-size: 13px;
  color: #94a3b8;
  font-style: italic;
  margin-top: 32px;
  padding: 16px;
  background: rgba(248, 250, 252, 0.6);
  border-radius: 10px;
  border: 1px dashed #cbd5e1;
}
.working-days-grid[_ngcontent-ng-c2112215673] {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}
.day-checkbox[_ngcontent-ng-c2112215673] {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  cursor: pointer;
  background: white;
  transition: all 0.2s ease;
}
.day-checkbox[_ngcontent-ng-c2112215673]:hover {
  border-color: #14b8a6;
  background: #f0fdfa;
}
.day-checkbox[_ngcontent-ng-c2112215673]   input[_ngcontent-ng-c2112215673] {
  width: 16px;
  height: 16px;
  accent-color: #14b8a6;
}
.day-checkbox-label[_ngcontent-ng-c2112215673] {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}
.slot-card[_ngcontent-ng-c2112215673] {
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 12px;
  padding: 14px;
  background: white;
  border-left: 4px solid #0F766E;
  transition: all 0.25s ease;
}
.slot-card[_ngcontent-ng-c2112215673]:hover {
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
  transform: translateY(-2px);
}
.available-border[_ngcontent-ng-c2112215673] {
  border-left-color: #0F766E;
}
.class-border[_ngcontent-ng-c2112215673] {
  border-left-color: #9333ea;
}
.busy-border[_ngcontent-ng-c2112215673] {
  border-left-color: #64748b;
}
.slot-header[_ngcontent-ng-c2112215673] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.type-tag[_ngcontent-ng-c2112215673] {
  font-size: 10px;
  padding: 4px 8px;
  border-radius: 6px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.type-tag.available[_ngcontent-ng-c2112215673] {
  background: #ccfbf1;
  color: #0f766e;
  border: 1px solid rgba(15, 118, 110, 0.2);
}
.type-tag.class[_ngcontent-ng-c2112215673] {
  background: #f3e8ff;
  color: #7e22ce;
  border: 1px solid rgba(126, 34, 206, 0.2);
}
.type-tag.busy[_ngcontent-ng-c2112215673] {
  background: #f1f5f9;
  color: #475569;
  border: 1px solid rgba(71, 85, 105, 0.2);
}
.icon-group[_ngcontent-ng-c2112215673] {
  display: flex;
  gap: 8px;
  align-items: center;
}
.edit-icon[_ngcontent-ng-c2112215673], 
.delete-icon[_ngcontent-ng-c2112215673] {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  width: 24px;
  height: 24px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.delete-icon[_ngcontent-ng-c2112215673] {
  color: #94a3b8;
}
.delete-icon[_ngcontent-ng-c2112215673]:hover {
  color: #ef4444;
  background: #fef2f2;
}
.edit-icon[_ngcontent-ng-c2112215673] {
  color: #94a3b8;
}
.edit-icon[_ngcontent-ng-c2112215673]:hover {
  color: #0F766E;
  background: rgba(15, 118, 110, 0.08);
}
.edit-icon[_ngcontent-ng-c2112215673]   svg[_ngcontent-ng-c2112215673], 
.delete-icon[_ngcontent-ng-c2112215673]   svg[_ngcontent-ng-c2112215673] {
  width: 16px;
  height: 16px;
}
.slot-title[_ngcontent-ng-c2112215673] {
  font-size: 14px;
  font-weight: 700;
  color: #0B191E;
  margin-bottom: 8px;
  line-height: 1.35;
}
.slot-time[_ngcontent-ng-c2112215673] {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
}
.time-icon[_ngcontent-ng-c2112215673] {
  width: 14px;
  height: 14px;
  color: #0F766E;
}
.modal-backdrop[_ngcontent-ng-c2112215673] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(2, 10, 13, 0.7);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-container[_ngcontent-ng-c2112215673] {
  background: white;
  width: 100%;
  max-width: 520px;
  border-radius: 16px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  font-family: "Plus Jakarta Sans", sans-serif;
}
.fade-in-up[_ngcontent-ng-c2112215673] {
  animation: _ngcontent-ng-c2112215673_fadeInUp 0.3s ease-out forwards;
}
@keyframes _ngcontent-ng-c2112215673_fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.modal-header[_ngcontent-ng-c2112215673] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #f1f5f9;
  background: #f8fafc;
}
.modal-header[_ngcontent-ng-c2112215673]   h2[_ngcontent-ng-c2112215673] {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #0B191E;
}
.close-btn[_ngcontent-ng-c2112215673] {
  background: transparent;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}
.close-btn[_ngcontent-ng-c2112215673]:hover {
  background: #fef2f2;
  color: #ef4444;
}
.modal-body[_ngcontent-ng-c2112215673] {
  padding: 24px;
}
.modal-footer[_ngcontent-ng-c2112215673] {
  padding: 16px 24px;
  background-color: #f8fafc;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
.btn-text[_ngcontent-ng-c2112215673] {
  background: transparent;
  border: 1px solid #cbd5e1;
  color: #64748b;
  font-weight: 600;
  cursor: pointer;
  padding: 8px 16px;
  border-radius: 8px;
  transition: all 0.2s ease;
}
.btn-text[_ngcontent-ng-c2112215673]:hover {
  background: #e2e8f0;
  color: #1e293b;
}
.form-row[_ngcontent-ng-c2112215673] {
  display: flex;
  width: 100%;
}
.gap-4[_ngcontent-ng-c2112215673] {
  gap: 16px;
}
.flex-1[_ngcontent-ng-c2112215673] {
  flex: 1;
}
.form-group[_ngcontent-ng-c2112215673] {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}
.form-group[_ngcontent-ng-c2112215673]   label[_ngcontent-ng-c2112215673] {
  font-size: 13px;
  font-weight: 700;
  color: #475569;
}
.modern-input[_ngcontent-ng-c2112215673], 
.modern-select[_ngcontent-ng-c2112215673] {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #1e293b;
  outline: none;
  transition: all 0.2s;
  box-sizing: border-box;
  background: white;
  font-family: inherit;
}
.modern-input[_ngcontent-ng-c2112215673]:focus, 
.modern-select[_ngcontent-ng-c2112215673]:focus {
  border-color: #0F766E;
  box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.12);
}
html.dark[_ngcontent-ng-c2112215673]   .lecturer-layout[_ngcontent-ng-c2112215673] {
  background:
    radial-gradient(
      circle at top right,
      #0a2d36 0%,
      #031317 50%,
      #020a0d 100%) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .page-title[_ngcontent-ng-c2112215673] {
  background:
    linear-gradient(
      135deg,
      #ffffff 40%,
      #a5f3fc 100%) !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  display: inline-block !important;
}
html.dark[_ngcontent-ng-c2112215673]   .page-subtitle[_ngcontent-ng-c2112215673] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .btn-primary[_ngcontent-ng-c2112215673] {
  background-color: #2dd4bf !important;
  color: #020a0d !important;
  font-weight: 700 !important;
  box-shadow: 0 4px 12px rgba(45, 212, 191, 0.25) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .btn-primary[_ngcontent-ng-c2112215673]:hover {
  background-color: #14b8a6 !important;
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c2112215673]   .glass-card.day-column[_ngcontent-ng-c2112215673] {
  background: rgba(9, 29, 36, 0.65) !important;
  -webkit-backdrop-filter: blur(20px) !important;
  backdrop-filter: blur(20px) !important;
  border: 1px solid rgba(45, 212, 191, 0.15) !important;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .glass-card.day-column[_ngcontent-ng-c2112215673]:hover {
  border-color: rgba(45, 212, 191, 0.35) !important;
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.2) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .day-header[_ngcontent-ng-c2112215673] {
  background: rgba(226, 232, 240, 0.12) !important;
  border-bottom: 2px solid rgba(45, 212, 191, 0.25) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .day-header[_ngcontent-ng-c2112215673]   h3[_ngcontent-ng-c2112215673] {
  color: #2dd4bf !important;
  font-weight: 800 !important;
  letter-spacing: 1px !important;
}
html.dark[_ngcontent-ng-c2112215673]   .slot-card[_ngcontent-ng-c2112215673] {
  background: rgba(5, 20, 25, 0.75) !important;
  border: 1px solid rgba(45, 212, 191, 0.2) !important;
  border-radius: 12px !important;
  padding: 14px !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4) !important;
  -webkit-backdrop-filter: blur(8px) !important;
  backdrop-filter: blur(8px) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .slot-card[_ngcontent-ng-c2112215673]:hover {
  background: rgba(9, 29, 36, 0.9) !important;
  border-color: rgba(45, 212, 191, 0.35) !important;
  transform: translateY(-2px) !important;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .available-border[_ngcontent-ng-c2112215673] {
  border-left: 4px solid #2dd4bf !important;
}
html.dark[_ngcontent-ng-c2112215673]   .class-border[_ngcontent-ng-c2112215673] {
  border-left: 4px solid #c084fc !important;
}
html.dark[_ngcontent-ng-c2112215673]   .busy-border[_ngcontent-ng-c2112215673] {
  border-left: 4px solid #94a3b8 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .type-tag.available[_ngcontent-ng-c2112215673] {
  background: rgba(45, 212, 191, 0.2) !important;
  color: #5eead4 !important;
  border: 1px solid rgba(45, 212, 191, 0.4) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .type-tag.class[_ngcontent-ng-c2112215673] {
  background: rgba(147, 51, 234, 0.25) !important;
  color: #d8b4fe !important;
  border: 1px solid rgba(168, 85, 247, 0.4) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .type-tag.busy[_ngcontent-ng-c2112215673] {
  background: rgba(148, 163, 184, 0.2) !important;
  color: #e2e8f0 !important;
  border: 1px solid rgba(148, 163, 184, 0.3) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .empty-day[_ngcontent-ng-c2112215673] {
  color: #5eead4 !important;
  background: rgba(15, 118, 110, 0.15) !important;
  border: 1.5px dashed rgba(45, 212, 191, 0.35) !important;
  text-align: center !important;
  font-weight: 700 !important;
  padding: 16px !important;
  border-radius: 12px !important;
  font-size: 13px !important;
  text-shadow: 0 0 10px rgba(45, 212, 191, 0.25) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .slot-title[_ngcontent-ng-c2112215673] {
  color: #ffffff !important;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.15) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .slot-time[_ngcontent-ng-c2112215673], 
.dark[_nghost-ng-c2112215673]   .slot-time[_ngcontent-ng-c2112215673], .dark   [_nghost-ng-c2112215673]   .slot-time[_ngcontent-ng-c2112215673] {
  color: #ffc156 !important;
  font-weight: 700 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .time-icon[_ngcontent-ng-c2112215673], 
.dark[_nghost-ng-c2112215673]   .time-icon[_ngcontent-ng-c2112215673], .dark   [_nghost-ng-c2112215673]   .time-icon[_ngcontent-ng-c2112215673] {
  color: #ffc156 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .edit-icon[_ngcontent-ng-c2112215673] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .edit-icon[_ngcontent-ng-c2112215673]:hover {
  color: #2dd4bf !important;
  background: rgba(45, 212, 191, 0.18) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .delete-icon[_ngcontent-ng-c2112215673] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .delete-icon[_ngcontent-ng-c2112215673]:hover {
  color: #f87171 !important;
  background: rgba(239, 68, 68, 0.18) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modal-container[_ngcontent-ng-c2112215673] {
  background: #091d24 !important;
  border: 1.5px solid rgba(45, 212, 191, 0.3) !important;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.75) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modal-header[_ngcontent-ng-c2112215673] {
  background: rgba(5, 20, 25, 0.9) !important;
  border-bottom: 1px solid rgba(45, 212, 191, 0.2) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modal-header[_ngcontent-ng-c2112215673]   h2[_ngcontent-ng-c2112215673] {
  color: #ffffff !important;
  font-weight: 800 !important;
  background:
    linear-gradient(
      135deg,
      #ffffff 60%,
      #a5f3fc 100%) !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}
html.dark[_ngcontent-ng-c2112215673]   .close-btn[_ngcontent-ng-c2112215673] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .close-btn[_ngcontent-ng-c2112215673]:hover {
  color: #f87171 !important;
  background: rgba(239, 68, 68, 0.18) !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modal-body[_ngcontent-ng-c2112215673] {
  background: #091d24 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modal-footer[_ngcontent-ng-c2112215673] {
  background-color: #051419 !important;
  background: #051419 !important;
  border-top: 1px solid rgba(45, 212, 191, 0.2) !important;
  border-bottom: none !important;
}
html.dark[_ngcontent-ng-c2112215673]   .btn-text[_ngcontent-ng-c2112215673] {
  background: rgba(15, 118, 110, 0.15) !important;
  border: 1px solid rgba(45, 212, 191, 0.3) !important;
  color: #5eead4 !important;
  font-weight: 700 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .btn-text[_ngcontent-ng-c2112215673]:hover {
  background: rgba(45, 212, 191, 0.25) !important;
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c2112215673]   .form-group[_ngcontent-ng-c2112215673]   label[_ngcontent-ng-c2112215673] {
  color: #2dd4bf !important;
  font-weight: 700 !important;
  letter-spacing: 0.5px !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modern-input[_ngcontent-ng-c2112215673], 
html.dark[_ngcontent-ng-c2112215673]   .modern-select[_ngcontent-ng-c2112215673] {
  background-color: #051419 !important;
  border: 1.5px solid rgba(45, 212, 191, 0.3) !important;
  color: #ffffff !important;
  font-weight: 600 !important;
}
html.dark[_ngcontent-ng-c2112215673]   input[type=time][_ngcontent-ng-c2112215673]::-webkit-calendar-picker-indicator, 
html.dark[_ngcontent-ng-c2112215673]   input[type=date][_ngcontent-ng-c2112215673]::-webkit-calendar-picker-indicator, 
html.dark[_ngcontent-ng-c2112215673]   .modern-input[_ngcontent-ng-c2112215673]::-webkit-calendar-picker-indicator {
  filter: invert(1) brightness(2) !important;
  cursor: pointer !important;
  opacity: 0.95 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modern-input[_ngcontent-ng-c2112215673]::placeholder {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c2112215673]   .modern-input[_ngcontent-ng-c2112215673]:focus, 
html.dark[_ngcontent-ng-c2112215673]   .modern-select[_ngcontent-ng-c2112215673]:focus {
  border-color: #2dd4bf !important;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.2) !important;
  background-color: #091d24 !important;
}
html.dark[_ngcontent-ng-c2112215673]   select[_ngcontent-ng-c2112215673]   option[_ngcontent-ng-c2112215673] {
  background-color: #091d24 !important;
  color: #ffffff !important;
}
@media (max-width: 1400px) {
  .dashboard-wrapper[_ngcontent-ng-c2112215673] {
    padding: 24px 20px;
  }
  .weekly-planner[_ngcontent-ng-c2112215673] {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 12px;
  }
}
@media (max-width: 1200px) {
  .dashboard-wrapper[_ngcontent-ng-c2112215673] {
    padding: 24px 16px;
  }
  .weekly-planner[_ngcontent-ng-c2112215673] {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c2112215673] {
    padding: 16px 12px;
  }
  .weekly-planner[_ngcontent-ng-c2112215673] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .page-title[_ngcontent-ng-c2112215673] {
    font-size: 24px;
  }
  .page-subtitle[_ngcontent-ng-c2112215673] {
    font-size: 13px;
  }
  .glass-card.day-column[_ngcontent-ng-c2112215673] {
    min-height: auto;
  }
}
/*# sourceMappingURL=/lecturer-schedule.css.map */</style><style ng-app-id="ng">
.sidebar[_ngcontent-ng-c2108382742] {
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
.sidebar-header[_ngcontent-ng-c2108382742] {
  padding: 32px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
}
.brand-icon[_ngcontent-ng-c2108382742] {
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
.sidebar-header[_ngcontent-ng-c2108382742]   h2[_ngcontent-ng-c2108382742] {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.role-badge.lecturer[_ngcontent-ng-c2108382742] {
  display: inline-block;
  margin-top: 8px;
  background-color: rgba(16, 185, 129, 0.2);
  color: #ffc156;
  border: 1px solid rgb(252, 194, 94);
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.sidebar-nav[_ngcontent-ng-c2108382742] {
  flex: 1;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.sidebar-nav[_ngcontent-ng-c2108382742]::-webkit-scrollbar {
  display: none;
}
.nav-item[_ngcontent-ng-c2108382742] {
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
.nav-icon[_ngcontent-ng-c2108382742] {
  width: 20px;
  height: 20px;
}
.nav-item[_ngcontent-ng-c2108382742]:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: white;
}
.nav-item.active[_ngcontent-ng-c2108382742] {
  background-color: rgba(15, 118, 110, 0.15);
  color: white;
  border-left: 4px solid #0F766E;
}
.notif-sidebar-container[_ngcontent-ng-c2108382742] {
  position: relative;
  width: 100%;
}
.notif-nav-btn[_ngcontent-ng-c2108382742] {
  width: 100%;
  background: transparent;
  border: none;
  cursor: pointer;
  justify-content: space-between;
  text-align: left;
}
.notif-left[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.notif-sidebar-badge[_ngcontent-ng-c2108382742] {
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
.notif-sidebar-off[_ngcontent-ng-c2108382742] {
  font-size: 11px;
  font-weight: 600;
  color: #6b7280;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}
.drawer-backdrop[_ngcontent-ng-c2108382742] {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.45);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  z-index: 9998;
  animation: _ngcontent-ng-c2108382742_fadeInBackdrop 0.25s ease-out forwards;
}
@keyframes _ngcontent-ng-c2108382742_fadeInBackdrop {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.quick-drawer-panel[_ngcontent-ng-c2108382742] {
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
.quick-drawer-panel.open[_ngcontent-ng-c2108382742] {
  transform: translateX(0);
}
.drawer-header[_ngcontent-ng-c2108382742] {
  padding: 20px 24px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.title-with-badge[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  gap: 10px;
}
.drawer-title-area[_ngcontent-ng-c2108382742]   h3[_ngcontent-ng-c2108382742] {
  margin: 0;
  font-size: 18px;
  font-weight: 800;
  color: #0B191E;
}
.drawer-subtitle[_ngcontent-ng-c2108382742] {
  margin: 3px 0 0 0;
  font-size: 12.5px;
  color: #64748b;
  font-weight: 500;
}
.drawer-header-actions[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  gap: 14px;
}
.drawer-close-btn[_ngcontent-ng-c2108382742] {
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
.drawer-close-btn[_ngcontent-ng-c2108382742]:hover {
  color: #ef4444;
  background: #fef2f2;
}
.drawer-filter-bar[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #f1f5f9;
  overflow-x: auto;
  scrollbar-width: none;
}
.drawer-filter-bar[_ngcontent-ng-c2108382742]::-webkit-scrollbar {
  display: none;
}
.filter-pill[_ngcontent-ng-c2108382742] {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: #64748b;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}
.filter-pill[_ngcontent-ng-c2108382742]:hover {
  background: #f1f5f9;
  color: #334155;
}
.filter-pill.active[_ngcontent-ng-c2108382742] {
  background: #0f766e;
  color: #ffffff;
  border-color: #0f766e;
  box-shadow: 0 1px 4px rgba(15, 118, 110, 0.25);
}
.clear-all-btn[_ngcontent-ng-c2108382742] {
  background: none;
  border: none;
  color: #94a3b8;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}
.clear-all-btn[_ngcontent-ng-c2108382742]:hover {
  color: #ef4444;
}
.drawer-actions-bar[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 24px;
  background: #ffffff;
  border-bottom: 1px solid #f1f5f9;
}
.total-count-lbl[_ngcontent-ng-c2108382742] {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.mark-read-btn[_ngcontent-ng-c2108382742] {
  background: transparent;
  border: none;
  color: #0F766E;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}
.mark-read-btn[_ngcontent-ng-c2108382742]:hover:not(:disabled) {
  color: #115e59;
  text-decoration: underline;
}
.mark-read-btn[_ngcontent-ng-c2108382742]:disabled {
  color: #cbd5e1;
  cursor: not-allowed;
}
.drawer-body[_ngcontent-ng-c2108382742] {
  flex: 1;
  overflow-y: auto;
  padding: 20px 24px;
}
.time-group-section[_ngcontent-ng-c2108382742] {
  margin-bottom: 24px;
}
.group-section-title[_ngcontent-ng-c2108382742] {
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
.group-count[_ngcontent-ng-c2108382742] {
  background: rgba(15, 118, 110, 0.1);
  color: #0F766E;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
}
.drawer-notif-card[_ngcontent-ng-c2108382742] {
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
}
.drawer-notif-card[_ngcontent-ng-c2108382742]:hover {
  background: #f8fafc;
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.08);
  border-color: #cbd5e1;
}
.drawer-notif-card.unread[_ngcontent-ng-c2108382742] {
  background: #f0fdfa;
  border-left: 4px solid #0F766E;
  border-color: rgba(15, 118, 110, 0.3);
}
.drawer-notif-card.maintenance-card[_ngcontent-ng-c2108382742] {
  border-left: 4px solid #f97316 !important;
  background: #fffbf5;
}
.card-left[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  align-self: flex-start;
  margin-top: 2px;
}
.card-status-badge[_ngcontent-ng-c2108382742] {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card-status-badge[_ngcontent-ng-c2108382742]   svg[_ngcontent-ng-c2108382742], 
.card-status-badge[_ngcontent-ng-c2108382742]   .type-svg[_ngcontent-ng-c2108382742] {
  width: 22px;
  height: 22px;
  display: block;
  margin: auto;
}
.card-status-badge.booking[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #dcfce7 0%,
      #a7f3d0 100%);
  color: #047857;
  border: 1.5px solid #6ee7b7;
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.2);
}
.card-status-badge.reminder[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #fef3c7 0%,
      #fde68a 100%);
  color: #d97706;
  border: 1.5px solid #fcd34d;
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
}
.card-status-badge.cancellation[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #fee2e2 0%,
      #fecdd3 100%);
  color: #dc2626;
  border: 1.5px solid #fda4af;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
}
.card-status-badge.reschedule[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #ede9fe 0%,
      #ddd6fe 100%);
  color: #7c3aed;
  border: 1.5px solid #c4b5fd;
  box-shadow: 0 4px 12px rgba(124, 58, 237, 0.2);
}
.card-status-badge.maintenance[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #ffedd5 0%,
      #fed7aa 100%);
  color: #ea580c;
  border: 1.5px solid #fdba74;
  box-shadow: 0 4px 12px rgba(234, 88, 12, 0.2);
}
.card-status-badge.broadcast[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #fef9c3 0%,
      #fef08a 100%);
  color: #ca8a04;
  border: 1.5px solid #fde047;
  box-shadow: 0 4px 12px rgba(202, 138, 4, 0.2);
}
.card-status-badge.system[_ngcontent-ng-c2108382742] {
  background:
    linear-gradient(
      135deg,
      #e0f2fe 0%,
      #bae6fd 100%);
  color: #0284c7;
  border: 1.5px solid #7dd3fc;
  box-shadow: 0 4px 12px rgba(2, 132, 199, 0.2);
}
.card-content[_ngcontent-ng-c2108382742] {
  flex: 1;
  min-width: 0;
}
.card-meta[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.card-title[_ngcontent-ng-c2108382742] {
  font-size: 14px;
  font-weight: 700;
  color: #0B191E;
}
.card-time[_ngcontent-ng-c2108382742] {
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
  white-space: nowrap;
}
.card-msg[_ngcontent-ng-c2108382742] {
  font-size: 12.5px;
  color: #334155;
  line-height: 1.5;
  margin: 0 0 10px 0;
}
.card-actions-row[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}
.mini-btn[_ngcontent-ng-c2108382742] {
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
.mini-btn.approve-btn[_ngcontent-ng-c2108382742] {
  background: #0F766E;
  color: white;
  border: none;
  box-shadow: 0 2px 6px rgba(15, 118, 110, 0.2);
}
.mini-btn.approve-btn[_ngcontent-ng-c2108382742]:hover {
  background: #115e59;
}
.mini-btn.view-btn[_ngcontent-ng-c2108382742] {
  background: #f1f5f9;
  color: #334155;
  border: 1px solid #cbd5e1;
}
.mini-btn.view-btn[_ngcontent-ng-c2108382742]:hover {
  background: rgba(15, 118, 110, 0.1);
  color: #0F766E;
  border-color: #0F766E;
}
.dismiss-btn[_ngcontent-ng-c2108382742] {
  background: transparent;
  border: none;
  color: #cbd5e1;
  font-size: 18px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: color 0.2s;
}
.dismiss-btn[_ngcontent-ng-c2108382742]:hover {
  color: #ef4444;
}
.drawer-empty-state[_ngcontent-ng-c2108382742] {
  text-align: center;
  padding: 48px 20px;
}
.drawer-empty-state[_ngcontent-ng-c2108382742]   h4[_ngcontent-ng-c2108382742] {
  font-weight: 800;
  font-size: 16px;
  color: #0B191E;
  margin: 12px 0 6px;
}
.drawer-empty-state[_ngcontent-ng-c2108382742]   p[_ngcontent-ng-c2108382742] {
  font-size: 13px;
  color: #64748b;
  margin: 0 0 16px;
}
.notif-switch-box[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.switch-label[_ngcontent-ng-c2108382742] {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.toggle-pill[_ngcontent-ng-c2108382742] {
  width: 36px;
  height: 20px;
  background-color: #cbd5e1;
  border-radius: 999px;
  padding: 2px;
  transition: background-color 0.25s ease;
  display: flex;
  align-items: center;
}
.toggle-pill.on[_ngcontent-ng-c2108382742] {
  background-color: #0f766e;
}
.toggle-thumb[_ngcontent-ng-c2108382742] {
  width: 16px;
  height: 16px;
  background-color: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  transition: transform 0.25s ease;
}
.toggle-pill.on[_ngcontent-ng-c2108382742]   .toggle-thumb[_ngcontent-ng-c2108382742] {
  transform: translateX(16px);
}
.unread-pill[_ngcontent-ng-c2108382742] {
  font-size: 11px;
  font-weight: 700;
  background: #ccfbf1;
  color: #0f766e;
  padding: 2px 8px;
  border-radius: 12px;
}
.sidebar-footer[_ngcontent-ng-c2108382742] {
  padding: 24px 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  background-color: #0B191E;
  margin-top: auto;
  z-index: 50;
}
.theme-toggle-nav-btn[_ngcontent-ng-c2108382742] {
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
.theme-toggle-nav-btn[_ngcontent-ng-c2108382742]:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: white;
}
.logout-btn[_ngcontent-ng-c2108382742] {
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
.logout-btn[_ngcontent-ng-c2108382742]:hover {
  background-color: rgba(239, 68, 68, 0.1);
}
.dark[_nghost-ng-c2108382742]   .sidebar[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .sidebar[_ngcontent-ng-c2108382742] {
  background-color: #0B191E;
}
.dark[_nghost-ng-c2108382742]   .sidebar-footer[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .sidebar-footer[_ngcontent-ng-c2108382742] {
  background-color: #0B191E;
}
.dark[_nghost-ng-c2108382742]   .nav-item.active[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .nav-item.active[_ngcontent-ng-c2108382742] {
  background-color: rgba(45, 212, 191, 0.1);
  color: #2dd4bf;
  border-left: 4px solid #2dd4bf;
  box-shadow: inset 4px 0 12px rgba(45, 212, 191, 0.05);
}
.dark[_nghost-ng-c2108382742]   .role-badge.lecturer[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .role-badge.lecturer[_ngcontent-ng-c2108382742], 
html.dark[_nghost-ng-c2108382742]   .role-badge.lecturer[_ngcontent-ng-c2108382742], html.dark   [_nghost-ng-c2108382742]   .role-badge.lecturer[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .role-badge.lecturer[_ngcontent-ng-c2108382742] {
  background-color: rgba(16, 185, 129, 0.2) !important;
  color: #ffc156 !important;
  border: 1px solid rgb(252, 194, 94) !important;
}
.dark[_nghost-ng-c2108382742]   .nav-item[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .nav-item[_ngcontent-ng-c2108382742]:hover {
  color: #2dd4bf;
}
.dark[_nghost-ng-c2108382742]   .quick-drawer-panel[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .quick-drawer-panel[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .quick-drawer-panel[_ngcontent-ng-c2108382742] {
  background: #091d24 !important;
  color: #f8fafc !important;
  box-shadow: -10px 0 40px rgba(0, 0, 0, 0.75) !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-header[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-header[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-header[_ngcontent-ng-c2108382742] {
  background: #051419 !important;
  border-bottom-color: rgba(45, 212, 191, 0.18) !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-title-area[_ngcontent-ng-c2108382742]   h3[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-title-area[_ngcontent-ng-c2108382742]   h3[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-title-area[_ngcontent-ng-c2108382742]   h3[_ngcontent-ng-c2108382742] {
  color: #ffffff !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-subtitle[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-subtitle[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-subtitle[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .unread-pill[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .unread-pill[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .unread-pill[_ngcontent-ng-c2108382742] {
  background: rgba(45, 212, 191, 0.2) !important;
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c2108382742]   .switch-label[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .switch-label[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .switch-label[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .toggle-pill[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .toggle-pill[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .toggle-pill[_ngcontent-ng-c2108382742] {
  background-color: #334155 !important;
}
.dark[_nghost-ng-c2108382742]   .toggle-pill.on[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .toggle-pill.on[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .toggle-pill.on[_ngcontent-ng-c2108382742] {
  background-color: #2dd4bf !important;
}
.dark[_nghost-ng-c2108382742]   .toggle-pill.on[_ngcontent-ng-c2108382742]   .toggle-thumb[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .toggle-pill.on[_ngcontent-ng-c2108382742]   .toggle-thumb[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .toggle-pill.on[_ngcontent-ng-c2108382742]   .toggle-thumb[_ngcontent-ng-c2108382742] {
  background-color: #051419 !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-close-btn[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-close-btn[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-close-btn[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-close-btn[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .drawer-close-btn[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .drawer-close-btn[_ngcontent-ng-c2108382742]:hover {
  color: #f87171 !important;
  background: rgba(239, 68, 68, 0.18) !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-actions-bar[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-actions-bar[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-actions-bar[_ngcontent-ng-c2108382742] {
  background: #091d24 !important;
  border-bottom-color: rgba(45, 212, 191, 0.12) !important;
}
.dark[_nghost-ng-c2108382742]   .total-count-lbl[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .total-count-lbl[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .total-count-lbl[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .mark-read-btn[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .mark-read-btn[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .mark-read-btn[_ngcontent-ng-c2108382742] {
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c2108382742]   .mark-read-btn[_ngcontent-ng-c2108382742]:hover:not(:disabled), .dark   [_nghost-ng-c2108382742]   .mark-read-btn[_ngcontent-ng-c2108382742]:hover:not(:disabled), 
html.dark[_ngcontent-ng-c2108382742]   .mark-read-btn[_ngcontent-ng-c2108382742]:hover:not(:disabled) {
  color: #5eead4 !important;
}
.dark[_nghost-ng-c2108382742]   .group-section-title[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .group-section-title[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .group-section-title[_ngcontent-ng-c2108382742] {
  color: #2dd4bf !important;
  border-bottom-color: rgba(45, 212, 191, 0.25) !important;
}
.dark[_nghost-ng-c2108382742]   .group-count[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .group-count[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .group-count[_ngcontent-ng-c2108382742] {
  background: rgba(45, 212, 191, 0.15) !important;
  color: #5eead4 !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-notif-card[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-notif-card[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-notif-card[_ngcontent-ng-c2108382742] {
  background: rgba(5, 20, 25, 0.8) !important;
  border-color: rgba(45, 212, 191, 0.18) !important;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3) !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-notif-card[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .drawer-notif-card[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .drawer-notif-card[_ngcontent-ng-c2108382742]:hover {
  background: rgba(9, 29, 36, 0.95) !important;
  border-color: rgba(45, 212, 191, 0.35) !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-notif-card.unread[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-notif-card.unread[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-notif-card.unread[_ngcontent-ng-c2108382742] {
  background: #0c272e !important;
  border-left-color: #2dd4bf !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c2108382742]   .card-title[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .card-title[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .card-title[_ngcontent-ng-c2108382742] {
  color: #ffffff !important;
}
.dark[_nghost-ng-c2108382742]   .card-time[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .card-time[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .card-time[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .card-msg[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .card-msg[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .card-msg[_ngcontent-ng-c2108382742] {
  color: #cbd5e1 !important;
}
.dark[_nghost-ng-c2108382742]   .mini-btn.view-btn[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .mini-btn.view-btn[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .mini-btn.view-btn[_ngcontent-ng-c2108382742] {
  background: #051419 !important;
  color: #cbd5e1 !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c2108382742]   .mini-btn.view-btn[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .mini-btn.view-btn[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .mini-btn.view-btn[_ngcontent-ng-c2108382742]:hover {
  background: rgba(45, 212, 191, 0.15) !important;
  color: #2dd4bf !important;
  border-color: #2dd4bf !important;
}
.dark[_nghost-ng-c2108382742]   .dismiss-btn[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .dismiss-btn[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .dismiss-btn[_ngcontent-ng-c2108382742] {
  color: #64748b !important;
}
.dark[_nghost-ng-c2108382742]   .dismiss-btn[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .dismiss-btn[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .dismiss-btn[_ngcontent-ng-c2108382742]:hover {
  color: #f87171 !important;
}
.dark[_nghost-ng-c2108382742]   .empty-icon-wrap[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .empty-icon-wrap[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .empty-icon-wrap[_ngcontent-ng-c2108382742] {
  background: #051419 !important;
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-empty-state[_ngcontent-ng-c2108382742]   h4[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-empty-state[_ngcontent-ng-c2108382742]   h4[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-empty-state[_ngcontent-ng-c2108382742]   h4[_ngcontent-ng-c2108382742] {
  color: #ffffff !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-empty-state[_ngcontent-ng-c2108382742]   p[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-empty-state[_ngcontent-ng-c2108382742]   p[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-empty-state[_ngcontent-ng-c2108382742]   p[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .enable-notif-btn[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .enable-notif-btn[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .enable-notif-btn[_ngcontent-ng-c2108382742] {
  background: #2dd4bf !important;
  color: #020a0d !important;
  font-weight: 800 !important;
}
.dark[_nghost-ng-c2108382742]   .enable-notif-btn[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .enable-notif-btn[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .enable-notif-btn[_ngcontent-ng-c2108382742]:hover {
  background: #14b8a6 !important;
  color: #ffffff !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-filter-bar[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-filter-bar[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-filter-bar[_ngcontent-ng-c2108382742] {
  background: #06171d !important;
  border-bottom-color: rgba(45, 212, 191, 0.12) !important;
}
.dark[_nghost-ng-c2108382742]   .filter-pill[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .filter-pill[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .filter-pill[_ngcontent-ng-c2108382742] {
  background: #091d24 !important;
  border-color: rgba(45, 212, 191, 0.2) !important;
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .filter-pill[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .filter-pill[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .filter-pill[_ngcontent-ng-c2108382742]:hover {
  color: #2dd4bf !important;
  border-color: #2dd4bf !important;
}
.dark[_nghost-ng-c2108382742]   .filter-pill.active[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .filter-pill.active[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .filter-pill.active[_ngcontent-ng-c2108382742] {
  background: #0f766e !important;
  color: #ffffff !important;
  border-color: #2dd4bf !important;
}
.dark[_nghost-ng-c2108382742]   .clear-all-btn[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .clear-all-btn[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .clear-all-btn[_ngcontent-ng-c2108382742] {
  color: #94a3b8 !important;
}
.dark[_nghost-ng-c2108382742]   .clear-all-btn[_ngcontent-ng-c2108382742]:hover, .dark   [_nghost-ng-c2108382742]   .clear-all-btn[_ngcontent-ng-c2108382742]:hover, 
html.dark[_ngcontent-ng-c2108382742]   .clear-all-btn[_ngcontent-ng-c2108382742]:hover {
  color: #f87171 !important;
}
.dark[_nghost-ng-c2108382742]   .drawer-notif-card.maintenance-card[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .drawer-notif-card.maintenance-card[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .drawer-notif-card.maintenance-card[_ngcontent-ng-c2108382742] {
  border-left-color: #ea580c !important;
  background: rgba(35, 18, 12, 0.75) !important;
}
.lecturer-toast-container[_ngcontent-ng-c2108382742] {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 10050;
  max-width: 400px;
  width: calc(100% - 48px);
  cursor: pointer;
  animation: _ngcontent-ng-c2108382742_toastSlideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes _ngcontent-ng-c2108382742_toastSlideDown {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.lecturer-toast-card[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.96);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(15, 118, 110, 0.2);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.lecturer-toast-card[_ngcontent-ng-c2108382742]:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 35px rgba(0, 0, 0, 0.18);
}
.lecturer-toast-card.success[_ngcontent-ng-c2108382742] {
  border-left: 5px solid #10b981;
}
.lecturer-toast-card.warning[_ngcontent-ng-c2108382742] {
  border-left: 5px solid #f59e0b;
}
.lecturer-toast-card.error[_ngcontent-ng-c2108382742] {
  border-left: 5px solid #f43f5e;
}
.lecturer-toast-card.info[_ngcontent-ng-c2108382742] {
  border-left: 5px solid #0f766e;
}
.toast-icon-wrap[_ngcontent-ng-c2108382742] {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: #f1f5f9;
}
.toast-body[_ngcontent-ng-c2108382742] {
  flex: 1;
  min-width: 0;
}
.toast-header-row[_ngcontent-ng-c2108382742] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
}
.toast-title[_ngcontent-ng-c2108382742] {
  font-size: 13.5px;
  font-weight: 700;
  color: #1e293b;
}
.toast-time[_ngcontent-ng-c2108382742] {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: #0f766e;
  background: rgba(15, 118, 110, 0.1);
  padding: 1px 6px;
  border-radius: 999px;
}
.toast-desc[_ngcontent-ng-c2108382742] {
  font-size: 12px;
  color: #475569;
  line-height: 1.4;
  margin: 0;
}
.toast-close-btn[_ngcontent-ng-c2108382742] {
  background: none;
  border: none;
  color: #94a3b8;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
  transition: color 0.2s;
}
.toast-close-btn[_ngcontent-ng-c2108382742]:hover {
  color: #ef4444;
}
.dark[_nghost-ng-c2108382742]   .lecturer-toast-card[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .lecturer-toast-card[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .lecturer-toast-card[_ngcontent-ng-c2108382742] {
  background: rgba(11, 25, 30, 0.95) !important;
  border-color: rgba(45, 212, 191, 0.25) !important;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5) !important;
}
.dark[_nghost-ng-c2108382742]   .toast-title[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .toast-title[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .toast-title[_ngcontent-ng-c2108382742] {
  color: #f1f5f9 !important;
}
.dark[_nghost-ng-c2108382742]   .toast-desc[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .toast-desc[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .toast-desc[_ngcontent-ng-c2108382742] {
  color: #cbd5e1 !important;
}
.dark[_nghost-ng-c2108382742]   .toast-icon-wrap[_ngcontent-ng-c2108382742], .dark   [_nghost-ng-c2108382742]   .toast-icon-wrap[_ngcontent-ng-c2108382742], 
html.dark[_ngcontent-ng-c2108382742]   .toast-icon-wrap[_ngcontent-ng-c2108382742] {
  background: #192c33 !important;
}
@keyframes _ngcontent-ng-c2108382742_notifPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}
.notif-sidebar-badge.pulse[_ngcontent-ng-c2108382742] {
  animation: _ngcontent-ng-c2108382742_notifPulse 2s infinite ease-in-out;
}
@media (max-width: 1024px) {
  .sidebar[_ngcontent-ng-c2108382742] {
    width: 72px;
  }
  .sidebar-header[_ngcontent-ng-c2108382742] {
    padding: 20px 0;
  }
  .sidebar-header[_ngcontent-ng-c2108382742]   h2[_ngcontent-ng-c2108382742], 
   .role-badge[_ngcontent-ng-c2108382742] {
    display: none !important;
  }
  .nav-item[_ngcontent-ng-c2108382742] {
    font-size: 0 !important;
    justify-content: center;
    padding: 12px 0;
    gap: 0;
  }
  .notif-sidebar-badge[_ngcontent-ng-c2108382742], 
   .notif-sidebar-off[_ngcontent-ng-c2108382742] {
    position: absolute;
    top: 4px;
    right: 8px;
  }
  .notif-flyout-panel[_ngcontent-ng-c2108382742] {
    left: 80px;
    top: 180px;
    width: 300px;
  }
  .sidebar-footer[_ngcontent-ng-c2108382742] {
    padding: 16px 8px;
  }
  .logout-btn[_ngcontent-ng-c2108382742] {
    font-size: 0 !important;
    padding: 12px;
    justify-content: center;
  }
  .theme-toggle-nav-btn[_ngcontent-ng-c2108382742] {
    justify-content: center;
    padding: 12px 0;
    gap: 0;
  }
  .theme-toggle-nav-btn[_ngcontent-ng-c2108382742]   span[_ngcontent-ng-c2108382742] {
    display: none !important;
  }
}
@media (max-width: 768px) {
  .sidebar[_ngcontent-ng-c2108382742] {
    width: 60px;
  }
  .sidebar-footer[_ngcontent-ng-c2108382742] {
    width: 60px;
  }
  .notif-flyout-panel[_ngcontent-ng-c2108382742] {
    left: 68px;
    top: 180px;
    width: 280px;
  }
}
/*# sourceMappingURL=/sidebar-lect.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],["focus"]);</script>
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-lecturer-schedule _nghost-ng-c2112215673="" ngh="1"><div _ngcontent-ng-c2112215673="" class="lecturer-layout"><app-sidebar-lect _ngcontent-ng-c2112215673="" _nghost-ng-c2108382742="" ngh="0"><aside _ngcontent-ng-c2108382742="" class="sidebar"><div _ngcontent-ng-c2108382742="" class="sidebar-header"><div _ngcontent-ng-c2108382742="" class="brand-icon">AL</div><h2 _ngcontent-ng-c2108382742="">ALCAS</h2><span _ngcontent-ng-c2108382742="" class="role-badge lecturer">Lecturer</span></div><nav _ngcontent-ng-c2108382742="" class="sidebar-nav"><a _ngcontent-ng-c2108382742="" routerlink="/lecturer" routerlinkactive="active" class="nav-item" href="/lecturer" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c2108382742="">Overview</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/schedule" routerlinkactive="active" class="nav-item active" href="/lecturer/schedule" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c2108382742="">My Schedule</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/appointments" routerlinkactive="active" class="nav-item" href="/lecturer/appointments" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c2108382742="">Appointments</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/history" routerlinkactive="active" class="nav-item" href="/lecturer/history" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c2108382742="">Consultation History</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/profile" routerlinkactive="active" class="nav-item" href="/lecturer/profile" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg><span _ngcontent-ng-c2108382742="">My Profile</span></a><div _ngcontent-ng-c2108382742="" class="notif-sidebar-container"><button _ngcontent-ng-c2108382742="" title="Toggle Live Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c2108382742="" class="notif-left"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c2108382742="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c2108382742="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c2108382742="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c2108382742="" class="sidebar-footer"><button _ngcontent-ng-c2108382742="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c2108382742="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c2108382742="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c2108382742="" class="drawer-header"><div _ngcontent-ng-c2108382742="" class="drawer-title-area"><div _ngcontent-ng-c2108382742="" class="title-with-badge"><h3 _ngcontent-ng-c2108382742="">Live Notifications</h3><!--container--></div><p _ngcontent-ng-c2108382742="" class="drawer-subtitle">Real-time alerts, bookings, and system updates</p></div><div _ngcontent-ng-c2108382742="" class="drawer-header-actions"><div _ngcontent-ng-c2108382742="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c2108382742="" class="switch-label">On</span><div _ngcontent-ng-c2108382742="" class="toggle-pill on"><span _ngcontent-ng-c2108382742="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c2108382742="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><div _ngcontent-ng-c2108382742="" class="drawer-filter-bar"><button _ngcontent-ng-c2108382742="" class="filter-pill active" jsaction="click:;"> All (0) </button><button _ngcontent-ng-c2108382742="" class="filter-pill" jsaction="click:;"> Bookings </button><button _ngcontent-ng-c2108382742="" class="filter-pill" jsaction="click:;"> Reschedules </button><button _ngcontent-ng-c2108382742="" class="filter-pill" jsaction="click:;"> System </button></div><!--container--><!--container--><div _ngcontent-ng-c2108382742="" class="drawer-body"><!--container--><div _ngcontent-ng-c2108382742="" class="drawer-empty-state"><div _ngcontent-ng-c2108382742="" class="empty-icon-wrap"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c2108382742="">All Caught Up!</h4><p _ngcontent-ng-c2108382742="">No notifications found in this category.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div><!--container--></app-sidebar-lect><main _ngcontent-ng-c2112215673="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c2112215673="" class="dashboard-wrapper"><div _ngcontent-ng-c2112215673="" class="dashboard-header flex-between"><div _ngcontent-ng-c2112215673=""><h1 _ngcontent-ng-c2112215673="" class="page-title">My Schedule</h1><p _ngcontent-ng-c2112215673="" class="page-subtitle">Manage your availability, classes, and busy blocks for the week.</p></div><button _ngcontent-ng-c2112215673="" class="btn-primary" jsaction="click:;">+ Add Time Slot</button></div><div _ngcontent-ng-c2112215673="" class="weekly-planner"><div _ngcontent-ng-c2112215673="" class="glass-card day-column"><div _ngcontent-ng-c2112215673="" class="day-header"><h3 _ngcontent-ng-c2112215673="">Sunday</h3></div><div _ngcontent-ng-c2112215673="" class="day-slots"><div _ngcontent-ng-c2112215673="" class="empty-day"> No slots scheduled </div><!--container--><!--container--></div></div><div _ngcontent-ng-c2112215673="" class="glass-card day-column"><div _ngcontent-ng-c2112215673="" class="day-header"><h3 _ngcontent-ng-c2112215673="">Monday</h3></div><div _ngcontent-ng-c2112215673="" class="day-slots"><!--container--><div _ngcontent-ng-c2112215673="" class="slot-card class-border"><div _ngcontent-ng-c2112215673="" class="slot-header flex-between"><span _ngcontent-ng-c2112215673="" class="type-tag class">CLASS</span><div _ngcontent-ng-c2112215673="" class="icon-group"><button _ngcontent-ng-c2112215673="" title="Edit Slot" class="edit-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button _ngcontent-ng-c2112215673="" title="Delete Slot" class="delete-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div><div _ngcontent-ng-c2112215673="" class="slot-title">STIA1123 Programming 1</div><div _ngcontent-ng-c2112215673="" class="slot-time"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="time-icon"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 09:00 AM - 11:00 AM </div></div><div _ngcontent-ng-c2112215673="" class="slot-card available-border"><div _ngcontent-ng-c2112215673="" class="slot-header flex-between"><span _ngcontent-ng-c2112215673="" class="type-tag available">AVAILABLE</span><div _ngcontent-ng-c2112215673="" class="icon-group"><button _ngcontent-ng-c2112215673="" title="Edit Slot" class="edit-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button _ngcontent-ng-c2112215673="" title="Delete Slot" class="delete-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div><div _ngcontent-ng-c2112215673="" class="slot-title">Open Consultation</div><div _ngcontent-ng-c2112215673="" class="slot-time"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="time-icon"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 02:00 PM - 04:00 PM </div></div><!--container--></div></div><div _ngcontent-ng-c2112215673="" class="glass-card day-column"><div _ngcontent-ng-c2112215673="" class="day-header"><h3 _ngcontent-ng-c2112215673="">Tuesday</h3></div><div _ngcontent-ng-c2112215673="" class="day-slots"><!--container--><div _ngcontent-ng-c2112215673="" class="slot-card available-border"><div _ngcontent-ng-c2112215673="" class="slot-header flex-between"><span _ngcontent-ng-c2112215673="" class="type-tag available">AVAILABLE</span><div _ngcontent-ng-c2112215673="" class="icon-group"><button _ngcontent-ng-c2112215673="" title="Edit Slot" class="edit-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button _ngcontent-ng-c2112215673="" title="Delete Slot" class="delete-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div><div _ngcontent-ng-c2112215673="" class="slot-title">FYP Advising Only</div><div _ngcontent-ng-c2112215673="" class="slot-time"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="time-icon"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 10:00 AM - 12:00 PM </div></div><!--container--></div></div><div _ngcontent-ng-c2112215673="" class="glass-card day-column"><div _ngcontent-ng-c2112215673="" class="day-header"><h3 _ngcontent-ng-c2112215673="">Wednesday</h3></div><div _ngcontent-ng-c2112215673="" class="day-slots"><!--container--><div _ngcontent-ng-c2112215673="" class="slot-card busy-border"><div _ngcontent-ng-c2112215673="" class="slot-header flex-between"><span _ngcontent-ng-c2112215673="" class="type-tag busy">BUSY</span><div _ngcontent-ng-c2112215673="" class="icon-group"><button _ngcontent-ng-c2112215673="" title="Edit Slot" class="edit-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button _ngcontent-ng-c2112215673="" title="Delete Slot" class="delete-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div><div _ngcontent-ng-c2112215673="" class="slot-title">Faculty Meeting</div><div _ngcontent-ng-c2112215673="" class="slot-time"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="time-icon"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 08:00 AM - 01:00 PM </div></div><!--container--></div></div><div _ngcontent-ng-c2112215673="" class="glass-card day-column"><div _ngcontent-ng-c2112215673="" class="day-header"><h3 _ngcontent-ng-c2112215673="">Thursday</h3></div><div _ngcontent-ng-c2112215673="" class="day-slots"><!--container--><div _ngcontent-ng-c2112215673="" class="slot-card available-border"><div _ngcontent-ng-c2112215673="" class="slot-header flex-between"><span _ngcontent-ng-c2112215673="" class="type-tag available">AVAILABLE</span><div _ngcontent-ng-c2112215673="" class="icon-group"><button _ngcontent-ng-c2112215673="" title="Edit Slot" class="edit-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button _ngcontent-ng-c2112215673="" title="Delete Slot" class="delete-icon" jsaction="click:;"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></div><div _ngcontent-ng-c2112215673="" class="slot-title">Open Consultation</div><div _ngcontent-ng-c2112215673="" class="slot-time"><svg _ngcontent-ng-c2112215673="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="time-icon"><path _ngcontent-ng-c2112215673="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> 02:30 PM - 04:30 PM </div></div><!--container--></div></div><!--container--></div></div></main><!--container--></div></app-lecturer-schedule><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"41":"t15","42":"t16","44":"t17","45":"t18","52":"t19","59":"t20","70":"t21","71":"t22","73":"t23","74":"t24","75":"t28"},"c":{"41":[],"42":[],"44":[{"i":"t17","r":3,"e":{"0":2}}],"45":[],"52":[],"59":[],"70":[{"i":"t21","r":1}],"71":[],"73":[],"74":[{"i":"t24","r":5,"e":{"0":4},"t":{"1":"t25","2":"t26","3":"t27"},"c":{"1":[{"i":"t25","r":1}],"2":[],"3":[]}}],"75":[]}},{"t":{"13":"t29","14":"t32"},"c":{"13":[{"i":"t29","r":1,"t":{"5":"t30","6":"t31"},"c":{"5":[{"i":"t30","r":1}],"6":[]}},{"i":"t29","r":1,"t":{"5":"t30","6":"t31"},"c":{"5":[],"6":[{"i":"t31","r":1,"x":2}]}},{"i":"t29","r":1,"t":{"5":"t30","6":"t31"},"c":{"5":[],"6":[{"i":"t31","r":1}]},"x":3}],"14":[]}},{"c":{"0":[{"i":"c2112215673","r":1}]}}]}</script></body></html>`;