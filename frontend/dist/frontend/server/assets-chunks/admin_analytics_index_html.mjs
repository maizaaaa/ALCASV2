export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.admin-layout[_ngcontent-ng-c2853388401] {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
}
.main-content[_ngcontent-ng-c2853388401] {
  flex: 1;
  overflow-y: auto;
}
.dashboard-wrapper[_ngcontent-ng-c2853388401] {
  padding: 32px;
}
.dashboard-header[_ngcontent-ng-c2853388401] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
}
.page-title[_ngcontent-ng-c2853388401] {
  font-size: 32px;
  font-weight: 800;
  color: #0d2219;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c2853388401] {
  color: #64748b;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.glass-card[_ngcontent-ng-c2853388401] {
  background: rgba(255, 255, 255, 0.95);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border-radius: 16px;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
}
.glass-card[_ngcontent-ng-c2853388401]:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
  border-color: rgba(20, 184, 166, 0.3);
}
.dashboard-modern-bg[_ngcontent-ng-c2853388401] {
  background-color: #f8fafc;
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 32px 32px;
  position: relative;
  overflow: hidden;
}
.ambient-glow[_ngcontent-ng-c2853388401] {
  position: absolute;
  top: -100px;
  left: 100px;
  width: 500px;
  height: 500px;
  background:
    radial-gradient(
      circle,
      rgba(20, 184, 166, 0.15) 0%,
      transparent 70%);
  pointer-events: none;
  z-index: 0;
}
.text-brand[_ngcontent-ng-c2853388401] {
  color: #14b8a6 !important;
}
.text-green[_ngcontent-ng-c2853388401] {
  color: #16a34a !important;
}
.text-dark[_ngcontent-ng-c2853388401] {
  color: #1f2937 !important;
}
.fade-in[_ngcontent-ng-c2853388401] {
  animation: _ngcontent-ng-c2853388401_fadeIn 0.4s ease-out;
}
@keyframes _ngcontent-ng-c2853388401_fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.glass-card[_ngcontent-ng-c2853388401] {
  background: rgba(255, 255, 255, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(13, 34, 25, 0.05);
}
.report-controls-card[_ngcontent-ng-c2853388401] {
  background: white;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 32px;
  border-top: 4px solid #14b8a6;
}
.controls-grid[_ngcontent-ng-c2853388401] {
  display: grid;
  grid-template-columns: 1fr 1fr 1.5fr auto;
  gap: 16px;
  align-items: end;
}
@media (max-width: 1024px) {
  .controls-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr 1fr;
  }
  .form-actions[_ngcontent-ng-c2853388401] {
    grid-column: 1 / -1;
  }
}
.form-group[_ngcontent-ng-c2853388401] {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.form-group[_ngcontent-ng-c2853388401]   label[_ngcontent-ng-c2853388401] {
  font-size: 13px;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.modern-input[_ngcontent-ng-c2853388401], 
.modern-select[_ngcontent-ng-c2853388401] {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: 0.2s;
  box-sizing: border-box;
  background: #f8fafc;
}
.modern-input[_ngcontent-ng-c2853388401]:focus, 
.modern-select[_ngcontent-ng-c2853388401]:focus {
  border-color: #14b8a6;
  background: white;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
}
.btn-primary[_ngcontent-ng-c2853388401] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: #1a4331;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
  height: 45px;
}
.btn-primary[_ngcontent-ng-c2853388401]:hover:not(:disabled) {
  background-color: #143426;
}
.btn-primary[_ngcontent-ng-c2853388401]:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.btn-outline[_ngcontent-ng-c2853388401] {
  background: transparent;
  border: 1.5px solid #cbd5e1;
  color: #475569;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}
.btn-outline[_ngcontent-ng-c2853388401]:hover {
  background: #f1f5f9;
  border-color: #94a3b8;
}
.btn-solid-dark[_ngcontent-ng-c2853388401] {
  background: #0f172a;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}
.btn-solid-dark[_ngcontent-ng-c2853388401]:hover {
  background: #1e293b;
}
.btn-premium-solid[_ngcontent-ng-c2853388401] {
  background-color: #0d2219;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}
.btn-premium-solid[_ngcontent-ng-c2853388401]:hover {
  background-color: #1a4331;
  transform: translateY(-2px);
}
.spinner[_ngcontent-ng-c2853388401] {
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top: 2px solid white;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  animation: _ngcontent-ng-c2853388401_spin 1s linear infinite;
}
.spinner-dark[_ngcontent-ng-c2853388401] {
  display: inline-block;
  border: 2px solid rgba(15, 118, 110, 0.25);
  border-top: 2px solid #0f766e;
  border-radius: 50%;
  width: 14px;
  height: 14px;
  animation: _ngcontent-ng-c2853388401_spin 1s linear infinite;
  vertical-align: middle;
  margin-right: 6px;
}
@keyframes _ngcontent-ng-c2853388401_spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
.empty-report-state[_ngcontent-ng-c2853388401] {
  background: white;
  border-radius: 12px;
  padding: 64px 20px;
  text-align: center;
  border: 2px dashed #e2e8f0;
}
.empty-icon[_ngcontent-ng-c2853388401] {
  width: 48px;
  height: 48px;
  color: #cbd5e1;
  margin-bottom: 16px;
}
.empty-report-state[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  font-size: 18px;
  color: #334155;
  margin: 0 0 8px 0;
}
.empty-report-state[_ngcontent-ng-c2853388401]   p[_ngcontent-ng-c2853388401] {
  color: #64748b;
  margin: 0;
  font-size: 14px;
}
.report-toolbar[_ngcontent-ng-c2853388401] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
}
.report-title[_ngcontent-ng-c2853388401] {
  font-size: 20px;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}
.export-actions[_ngcontent-ng-c2853388401] {
  display: flex;
  gap: 12px;
}
.metrics-grid[_ngcontent-ng-c2853388401] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  margin-bottom: 28px;
}
@media (max-width: 1024px) {
  .metrics-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .metrics-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr;
  }
}
.metric-card[_ngcontent-ng-c2853388401] {
  padding: 20px 22px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.metric-card-header[_ngcontent-ng-c2853388401] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.metric-label[_ngcontent-ng-c2853388401] {
  font-size: 11px;
  font-weight: 800;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.metric-tag[_ngcontent-ng-c2853388401] {
  font-size: 9.5px;
  font-weight: 800;
  padding: 2px 7px;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.tag-teal[_ngcontent-ng-c2853388401] {
  background: rgba(20, 184, 166, 0.12);
  color: #0f766e;
}
.tag-green[_ngcontent-ng-c2853388401] {
  background: #dcfce7;
  color: #15803d;
}
.tag-red[_ngcontent-ng-c2853388401] {
  background: #fee2e2;
  color: #b91c1c;
}
.tag-gray[_ngcontent-ng-c2853388401] {
  background: #f1f5f9;
  color: #475569;
}
.tag-blue[_ngcontent-ng-c2853388401] {
  background: #e0f2fe;
  color: #0369a1;
}
.tag-purple[_ngcontent-ng-c2853388401] {
  background: #f3e8ff;
  color: #7e22ce;
}
.metric-value[_ngcontent-ng-c2853388401] {
  font-size: 26px;
  font-weight: 800;
  color: #0d2219;
  letter-spacing: -0.5px;
}
.pct-sub[_ngcontent-ng-c2853388401] {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
}
.text-forest[_ngcontent-ng-c2853388401] {
  color: #0f766e !important;
}
.text-green[_ngcontent-ng-c2853388401] {
  color: #16a34a !important;
}
.text-red[_ngcontent-ng-c2853388401] {
  color: #dc2626 !important;
}
.text-muted-dark[_ngcontent-ng-c2853388401] {
  color: #334155 !important;
}
.interactive-card[_ngcontent-ng-c2853388401] {
  cursor: pointer;
  transition: all 0.2s ease;
}
.interactive-card[_ngcontent-ng-c2853388401]:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 16px -4px rgba(15, 118, 110, 0.15);
  border-color: #14b8a6;
}
.card-active[_ngcontent-ng-c2853388401] {
  border-color: #0f766e !important;
  box-shadow: 0 0 0 2.5px rgba(15, 118, 110, 0.25) !important;
  background: rgba(255, 255, 255, 0.98) !important;
}
.charts-layout[_ngcontent-ng-c2853388401] {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 24px;
}
@media (max-width: 1024px) {
  .charts-layout[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr;
  }
}
.chart-card[_ngcontent-ng-c2853388401] {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  border: 1px solid #f1f5f9;
}
.chart-card[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  font-size: 16px;
  font-weight: 700;
  color: #0d2219;
  margin: 0;
}
.chart-sub-label[_ngcontent-ng-c2853388401] {
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
  margin-top: 3px;
  display: block;
}
.chart-svg-container[_ngcontent-ng-c2853388401] {
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
}
.chart-svg-bars[_ngcontent-ng-c2853388401] {
  width: 100%;
  height: 100%;
  overflow: visible;
}
.chart-grid-line[_ngcontent-ng-c2853388401] {
  stroke: #e2e8f0;
  stroke-width: 1;
  stroke-dasharray: 4 4;
}
.chart-baseline[_ngcontent-ng-c2853388401] {
  stroke: #cbd5e1;
  stroke-width: 1.5;
}
.svg-bar-group[_ngcontent-ng-c2853388401] {
  cursor: pointer;
}
.svg-bar-rect[_ngcontent-ng-c2853388401] {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.svg-bar-group[_ngcontent-ng-c2853388401]:hover   .svg-bar-rect[_ngcontent-ng-c2853388401] {
  filter: brightness(1.18);
  transform: scaleY(1.03);
  transform-origin: bottom;
}
.bar-val-svg[_ngcontent-ng-c2853388401] {
  font-size: 11.5px;
  font-weight: 800;
  fill: #0f172a;
}
.bar-lbl-svg[_ngcontent-ng-c2853388401] {
  font-size: 11px;
  font-weight: 700;
  fill: #64748b;
}
.pie-chart-placeholder[_ngcontent-ng-c2853388401] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-top: 12px;
}
.donut-svg-wrapper[_ngcontent-ng-c2853388401] {
  display: flex;
  justify-content: center;
  align-items: center;
}
.donut-svg[_ngcontent-ng-c2853388401] {
  overflow: visible;
}
.donut-track[_ngcontent-ng-c2853388401] {
  stroke: #f1f5f9;
}
.donut-segment[_ngcontent-ng-c2853388401] {
  cursor: pointer;
  transition: stroke-width 0.2s ease, filter 0.2s ease;
}
.donut-segment[_ngcontent-ng-c2853388401]:hover {
  stroke-width: 25;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.15));
}
.donut-center-total[_ngcontent-ng-c2853388401] {
  font-size: 24px;
  font-weight: 800;
  fill: #0f172a;
}
.donut-center-label[_ngcontent-ng-c2853388401] {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1px;
  fill: #64748b;
}
.legend[_ngcontent-ng-c2853388401] {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.legend-item[_ngcontent-ng-c2853388401] {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #475569;
  padding: 6px 10px;
  border-radius: 6px;
  transition: background 0.15s ease;
}
.interactive-legend[_ngcontent-ng-c2853388401] {
  cursor: pointer;
}
.interactive-legend[_ngcontent-ng-c2853388401]:hover {
  background: #f1f5f9;
}
.active-legend[_ngcontent-ng-c2853388401] {
  background: #e6f4ea;
  font-weight: 700;
}
.legend-name[_ngcontent-ng-c2853388401] {
  font-size: 12.5px;
  color: #475569;
}
.legend-count[_ngcontent-ng-c2853388401] {
  margin-left: auto;
  font-size: 12.5px;
}
.green-text[_ngcontent-ng-c2853388401] {
  color: #16a34a;
}
.red-text[_ngcontent-ng-c2853388401] {
  color: #dc2626;
}
.gray-text[_ngcontent-ng-c2853388401] {
  color: #64748b;
}
.yellow-text[_ngcontent-ng-c2853388401] {
  color: #d97706;
}
.dot[_ngcontent-ng-c2853388401] {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
.dot.green[_ngcontent-ng-c2853388401] {
  background: #16a34a;
}
.dot.red[_ngcontent-ng-c2853388401] {
  background: #dc2626;
}
.dot.gray[_ngcontent-ng-c2853388401] {
  background: #94a3b8;
}
.dot.yellow[_ngcontent-ng-c2853388401] {
  background: #f59e0b;
}
.modal-container-large[_ngcontent-ng-c2853388401] {
  width: 95%;
  max-width: 900px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-body-large[_ngcontent-ng-c2853388401] {
  padding: 32px;
  overflow-y: auto;
  flex: 1;
}
.modal-body-large[_ngcontent-ng-c2853388401]   .metrics-grid[_ngcontent-ng-c2853388401] {
  grid-template-columns: repeat(4, 1fr);
  margin-bottom: 32px;
}
.modal-footer[_ngcontent-ng-c2853388401] {
  padding: 20px 32px;
  background: #f8fafc;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  border-top: 1px solid #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .admin-layout[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .admin-layout[_ngcontent-ng-c2853388401] {
  background:
    radial-gradient(
      circle at top right,
      #0a2d36 0%,
      #031317 50%,
      #020a0d 100%);
}
.dark[_nghost-ng-c2853388401]   .main-content[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .main-content[_ngcontent-ng-c2853388401] {
  background-color: transparent;
}
.dark[_nghost-ng-c2853388401]   .ambient-glow[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .ambient-glow[_ngcontent-ng-c2853388401] {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(
      circle at 15% 15%,
      rgba(45, 212, 191, 0.12) 0%,
      transparent 40%),
    radial-gradient(
      circle at 85% 20%,
      rgba(15, 118, 110, 0.15) 0%,
      transparent 45%),
    radial-gradient(
      circle at 50% 80%,
      rgba(20, 184, 166, 0.06) 0%,
      transparent 60%);
  pointer-events: none;
  z-index: 0;
}
.dark[_nghost-ng-c2853388401]   .dashboard-modern-bg[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .dashboard-modern-bg[_ngcontent-ng-c2853388401] {
  background-image: radial-gradient(rgba(45, 212, 191, 0.12) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
  background-color: transparent;
}
.dark[_nghost-ng-c2853388401]   .page-title[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .page-title[_ngcontent-ng-c2853388401] {
  background:
    linear-gradient(
      135deg,
      #ffffff 40%,
      #a5f3fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}
.dark[_nghost-ng-c2853388401]   .page-subtitle[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .page-subtitle[_ngcontent-ng-c2853388401] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2853388401]   .glass-card[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .glass-card[_ngcontent-ng-c2853388401] {
  background: rgba(9, 29, 36, 0.65);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(45, 212, 191, 0.15);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c2853388401]   .glass-card[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .glass-card[_ngcontent-ng-c2853388401]:hover {
  border-color: rgba(45, 212, 191, 0.35);
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c2853388401]   .report-controls-card[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .report-controls-card[_ngcontent-ng-c2853388401] {
  background: rgba(9, 29, 36, 0.65);
  border: 1px solid rgba(45, 212, 191, 0.15);
  border-top: 4px solid #2dd4bf;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4);
}
.dark[_nghost-ng-c2853388401]   .form-group[_ngcontent-ng-c2853388401]   label[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .form-group[_ngcontent-ng-c2853388401]   label[_ngcontent-ng-c2853388401] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2853388401]   .modern-input[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .modern-input[_ngcontent-ng-c2853388401], 
.dark[_nghost-ng-c2853388401]   .modern-select[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .modern-select[_ngcontent-ng-c2853388401] {
  background-color: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .modern-input[_ngcontent-ng-c2853388401]:focus, .dark   [_nghost-ng-c2853388401]   .modern-input[_ngcontent-ng-c2853388401]:focus, 
.dark[_nghost-ng-c2853388401]   .modern-select[_ngcontent-ng-c2853388401]:focus, .dark   [_nghost-ng-c2853388401]   .modern-select[_ngcontent-ng-c2853388401]:focus {
  border-color: #2dd4bf;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .btn-premium-solid[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .btn-premium-solid[_ngcontent-ng-c2853388401] {
  background:
    linear-gradient(
      135deg,
      #14b8a6 0%,
      #0d9488 100%);
  color: #020a0d;
  box-shadow: 0 4px 14px rgba(20, 184, 166, 0.4);
  font-weight: 700;
}
.dark[_nghost-ng-c2853388401]   .btn-premium-solid[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .btn-premium-solid[_ngcontent-ng-c2853388401]:hover {
  background:
    linear-gradient(
      135deg,
      #2dd4bf 0%,
      #14b8a6 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(20, 184, 166, 0.6);
}
.dark[_nghost-ng-c2853388401]   .btn-outline[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .btn-outline[_ngcontent-ng-c2853388401] {
  background-color: #091d24;
  border-color: #2dd4bf;
  color: #2dd4bf;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}
.dark[_nghost-ng-c2853388401]   .btn-outline[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .btn-outline[_ngcontent-ng-c2853388401]:hover {
  background-color: #2dd4bf;
  color: #020a0d;
  box-shadow: 0 8px 16px rgba(45, 212, 191, 0.25);
}
.dark[_nghost-ng-c2853388401]   .empty-report-state[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .empty-report-state[_ngcontent-ng-c2853388401] {
  background: rgba(9, 29, 36, 0.4);
  border-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .empty-report-state[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .empty-report-state[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .empty-report-state[_ngcontent-ng-c2853388401]   p[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .empty-report-state[_ngcontent-ng-c2853388401]   p[_ngcontent-ng-c2853388401] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2853388401]   .report-toolbar[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .report-toolbar[_ngcontent-ng-c2853388401] {
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .report-title[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .report-title[_ngcontent-ng-c2853388401] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .metric-card[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-card[_ngcontent-ng-c2853388401] {
  border-color: rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2853388401]   .metric-label[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-label[_ngcontent-ng-c2853388401] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2853388401]   .metric-value[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-value[_ngcontent-ng-c2853388401] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .metric-value.text-forest[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-value.text-forest[_ngcontent-ng-c2853388401] {
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c2853388401]   .metric-value.text-green[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-value.text-green[_ngcontent-ng-c2853388401] {
  color: #34d399 !important;
}
.dark[_nghost-ng-c2853388401]   .metric-value.text-dark[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-value.text-dark[_ngcontent-ng-c2853388401] {
  color: #f1f5f9 !important;
}
.dark[_nghost-ng-c2853388401]   .chart-card[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .chart-card[_ngcontent-ng-c2853388401] {
  background: rgba(9, 29, 36, 0.65);
  border-color: rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2853388401]   .chart-card[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .chart-card[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .pure-css-bar-chart[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .pure-css-bar-chart[_ngcontent-ng-c2853388401] {
  border-bottom-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .bar[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .bar[_ngcontent-ng-c2853388401] {
  background:
    linear-gradient(
      to top,
      rgba(13, 148, 136, 0.4),
      #2dd4bf);
  box-shadow: 0 4px 12px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .bar[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .bar[_ngcontent-ng-c2853388401]:hover {
  box-shadow: 0 6px 20px rgba(45, 212, 191, 0.5);
}
.dark[_nghost-ng-c2853388401]   .bar-value[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .bar-value[_ngcontent-ng-c2853388401] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .bar-label[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .bar-label[_ngcontent-ng-c2853388401] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2853388401]   .fake-pie[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .fake-pie[_ngcontent-ng-c2853388401] {
  box-shadow: inset 0 0 0 30px #091d24;
}
.dark[_nghost-ng-c2853388401]   .legend-item[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .legend-item[_ngcontent-ng-c2853388401] {
  color: #cbd5e1;
}
@media (max-width: 1024px) {
  .dashboard-wrapper[_ngcontent-ng-c2853388401] {
    padding: 24px 32px;
  }
  .controls-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr 1fr;
  }
  .form-actions[_ngcontent-ng-c2853388401] {
    grid-column: 1 / -1;
  }
  .btn-premium-solid[_ngcontent-ng-c2853388401] {
    width: 100%;
    justify-content: center;
  }
  .metrics-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: repeat(2, 1fr);
  }
  .charts-layout[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c2853388401] {
    padding: 20px 16px;
  }
  .dashboard-header[_ngcontent-ng-c2853388401] {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .controls-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr;
  }
  .form-actions[_ngcontent-ng-c2853388401] {
    grid-column: span 1;
  }
  .report-toolbar[_ngcontent-ng-c2853388401] {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .export-actions[_ngcontent-ng-c2853388401] {
    flex-direction: column;
    gap: 8px;
  }
  .export-actions[_ngcontent-ng-c2853388401]   button[_ngcontent-ng-c2853388401] {
    width: 100%;
    justify-content: center;
  }
  .metrics-grid[_ngcontent-ng-c2853388401] {
    grid-template-columns: 1fr;
  }
}
.report-subtitle-text[_ngcontent-ng-c2853388401] {
  font-size: 13px;
  color: #64748b;
  margin: 4px 0 0 0;
}
.metric-subtext[_ngcontent-ng-c2853388401] {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 6px;
  font-weight: 500;
}
.chart-header-row[_ngcontent-ng-c2853388401] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.chart-header-row[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  margin: 0;
}
.chart-badge[_ngcontent-ng-c2853388401] {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 6px;
  background: #e6f4ea;
  color: #0d2219;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.chart-empty[_ngcontent-ng-c2853388401] {
  text-align: center;
  padding: 40px 10px;
  color: #94a3b8;
  font-size: 13px;
  font-style: italic;
}
.table-card[_ngcontent-ng-c2853388401] {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
  border: 1px solid #f1f5f9;
}
.table-header-row[_ngcontent-ng-c2853388401] {
  margin-bottom: 16px;
}
.table-header-row[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  font-size: 16px;
  font-weight: 700;
  color: #0d2219;
  margin: 0 0 4px 0;
}
.table-subtitle[_ngcontent-ng-c2853388401] {
  font-size: 12px;
  color: #64748b;
  margin: 0;
}
.table-interactive-controls[_ngcontent-ng-c2853388401] {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
}
.filter-pills-row[_ngcontent-ng-c2853388401] {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pill-btn[_ngcontent-ng-c2853388401] {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #475569;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.pill-btn[_ngcontent-ng-c2853388401]:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}
.pill-btn.active[_ngcontent-ng-c2853388401] {
  background: #0f766e;
  color: white;
  border-color: #0f766e;
  box-shadow: 0 2px 6px rgba(15, 118, 110, 0.3);
}
.pill-btn.pill-green.active[_ngcontent-ng-c2853388401] {
  background: #16a34a;
  border-color: #16a34a;
}
.pill-btn.pill-red.active[_ngcontent-ng-c2853388401] {
  background: #dc2626;
  border-color: #dc2626;
}
.pill-btn.pill-gray.active[_ngcontent-ng-c2853388401] {
  background: #475569;
  border-color: #475569;
}
.pill-btn.pill-yellow.active[_ngcontent-ng-c2853388401] {
  background: #d97706;
  border-color: #d97706;
}
.table-search-row[_ngcontent-ng-c2853388401] {
  display: flex;
  gap: 10px;
  align-items: center;
}
.table-search-input[_ngcontent-ng-c2853388401] {
  flex: 1;
  max-width: 420px;
  padding: 9px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 13px;
  outline: none;
  background: #f8fafc;
  transition: all 0.2s ease;
}
.table-search-input[_ngcontent-ng-c2853388401]:focus {
  background: white;
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
}
.btn-clear-filter[_ngcontent-ng-c2853388401] {
  background: transparent;
  border: 1px dashed #94a3b8;
  color: #64748b;
  padding: 7px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn-clear-filter[_ngcontent-ng-c2853388401]:hover {
  background: #fee2e2;
  border-color: #f87171;
  color: #b91c1c;
}
.table-responsive[_ngcontent-ng-c2853388401] {
  overflow-x: auto;
}
.modern-table[_ngcontent-ng-c2853388401] {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  text-align: left;
}
.modern-table[_ngcontent-ng-c2853388401]   th[_ngcontent-ng-c2853388401] {
  padding: 12px 14px;
  background-color: #f8fafc;
  color: #475569;
  font-weight: 700;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 2px solid #e2e8f0;
}
.modern-table[_ngcontent-ng-c2853388401]   td[_ngcontent-ng-c2853388401] {
  padding: 12px 14px;
  border-bottom: 1px solid #f1f5f9;
  color: #334155;
}
.modern-table[_ngcontent-ng-c2853388401]   tr[_ngcontent-ng-c2853388401]:hover {
  background-color: #f8fafc;
}
.matric-badge[_ngcontent-ng-c2853388401] {
  font-family: monospace;
  background: #f1f5f9;
  color: #0f172a;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
}
.school-badge[_ngcontent-ng-c2853388401] {
  display: inline-block;
  background: rgba(20, 184, 166, 0.1);
  color: #0f766e;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}
.mode-badge[_ngcontent-ng-c2853388401] {
  font-size: 11px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
}
.status-pill[_ngcontent-ng-c2853388401] {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.status-pill.completed[_ngcontent-ng-c2853388401], 
.status-pill.text-green-600[_ngcontent-ng-c2853388401] {
  background-color: #DCFCE7;
  color: #16A34A;
}
.status-pill.no_show[_ngcontent-ng-c2853388401], 
.status-pill.no-show[_ngcontent-ng-c2853388401], 
.status-pill.text-violet-600[_ngcontent-ng-c2853388401] {
  background-color: #EDE9FE;
  color: #7C3AED;
}
.status-pill.cancelled[_ngcontent-ng-c2853388401], 
.status-pill.canceled[_ngcontent-ng-c2853388401], 
.status-pill.text-gray-500[_ngcontent-ng-c2853388401] {
  background-color: #F3F4F6;
  color: #6B7280;
}
.status-pill.rejected[_ngcontent-ng-c2853388401], 
.status-pill.text-red-600[_ngcontent-ng-c2853388401] {
  background-color: #FEE2E2;
  color: #DC2626;
}
.status-pill.confirmed[_ngcontent-ng-c2853388401], 
.status-pill.text-blue-600[_ngcontent-ng-c2853388401] {
  background-color: #DBEAFE;
  color: #2563EB;
}
.status-pill.pending[_ngcontent-ng-c2853388401], 
.status-pill.text-amber-600[_ngcontent-ng-c2853388401] {
  background-color: #FEF3C7;
  color: #D97706;
}
.status-pill.reschedule_pending[_ngcontent-ng-c2853388401], 
.status-pill.reschedule-pending[_ngcontent-ng-c2853388401], 
.status-pill.reschedule_request[_ngcontent-ng-c2853388401], 
.status-pill.reschedule-request[_ngcontent-ng-c2853388401], 
.status-pill.text-teal-600[_ngcontent-ng-c2853388401], 
.status-pill.text-teal-700[_ngcontent-ng-c2853388401] {
  background-color: #CCFBF1;
  color: #0F766E;
}
.empty-table-state[_ngcontent-ng-c2853388401] {
  text-align: center;
  padding: 32px 16px;
  color: #94a3b8;
  font-size: 13px;
  font-style: italic;
}
.empty-table-state[_ngcontent-ng-c2853388401]   a[_ngcontent-ng-c2853388401] {
  color: #0f766e;
  font-weight: 700;
  text-decoration: underline;
}
.error-banner[_ngcontent-ng-c2853388401] {
  background: #fef2f2;
  border: 1px solid #f87171;
  color: #991b1b;
  padding: 14px 20px;
  border-radius: 10px;
  margin-bottom: 24px;
  font-size: 14px;
}
.dark[_nghost-ng-c2853388401]   .report-subtitle-text[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .report-subtitle-text[_ngcontent-ng-c2853388401], 
.dark[_nghost-ng-c2853388401]   .metric-subtext[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .metric-subtext[_ngcontent-ng-c2853388401], 
.dark[_nghost-ng-c2853388401]   .table-subtitle[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .table-subtitle[_ngcontent-ng-c2853388401], 
.dark[_nghost-ng-c2853388401]   .chart-sub-label[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .chart-sub-label[_ngcontent-ng-c2853388401], 
.dark[_nghost-ng-c2853388401]   .pct-sub[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .pct-sub[_ngcontent-ng-c2853388401] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2853388401]   .table-card[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .table-card[_ngcontent-ng-c2853388401] {
  background: rgba(9, 29, 36, 0.65);
  border-color: rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2853388401]   .table-interactive-controls[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .table-interactive-controls[_ngcontent-ng-c2853388401] {
  border-top-color: rgba(45, 212, 191, 0.1);
}
.dark[_nghost-ng-c2853388401]   .pill-btn[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .pill-btn[_ngcontent-ng-c2853388401] {
  background: #091d24;
  border-color: #1e3e46;
  color: #cbd5e1;
}
.dark[_nghost-ng-c2853388401]   .pill-btn[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .pill-btn[_ngcontent-ng-c2853388401]:hover {
  background: #14343d;
  color: #ffffff;
}
.dark[_nghost-ng-c2853388401]   .table-search-input[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .table-search-input[_ngcontent-ng-c2853388401] {
  background: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .table-header-row[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .table-header-row[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .chart-badge[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .chart-badge[_ngcontent-ng-c2853388401] {
  background: rgba(45, 212, 191, 0.15);
  color: #2dd4bf;
}
.dark[_nghost-ng-c2853388401]   .chart-grid-line[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .chart-grid-line[_ngcontent-ng-c2853388401] {
  stroke: rgba(45, 212, 191, 0.1);
}
.dark[_nghost-ng-c2853388401]   .chart-baseline[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .chart-baseline[_ngcontent-ng-c2853388401] {
  stroke: rgba(45, 212, 191, 0.25);
}
.dark[_nghost-ng-c2853388401]   .bar-val-svg[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .bar-val-svg[_ngcontent-ng-c2853388401] {
  fill: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .bar-lbl-svg[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .bar-lbl-svg[_ngcontent-ng-c2853388401] {
  fill: #cbd5e1;
}
.dark[_nghost-ng-c2853388401]   .donut-track[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .donut-track[_ngcontent-ng-c2853388401] {
  stroke: #091d24;
}
.dark[_nghost-ng-c2853388401]   .donut-center-total[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .donut-center-total[_ngcontent-ng-c2853388401] {
  fill: #f1f5f9;
}
.dark[_nghost-ng-c2853388401]   .donut-center-label[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .donut-center-label[_ngcontent-ng-c2853388401] {
  fill: #94a3b8;
}
.dark[_nghost-ng-c2853388401]   .legend-name[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .legend-name[_ngcontent-ng-c2853388401] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2853388401]   .interactive-legend[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .interactive-legend[_ngcontent-ng-c2853388401]:hover {
  background: rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2853388401]   .active-legend[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .active-legend[_ngcontent-ng-c2853388401] {
  background: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .modern-table[_ngcontent-ng-c2853388401]   th[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .modern-table[_ngcontent-ng-c2853388401]   th[_ngcontent-ng-c2853388401] {
  background-color: rgba(15, 23, 42, 0.6);
  color: #cbd5e1;
  border-bottom-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2853388401]   .modern-table[_ngcontent-ng-c2853388401]   td[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .modern-table[_ngcontent-ng-c2853388401]   td[_ngcontent-ng-c2853388401] {
  border-bottom-color: rgba(45, 212, 191, 0.08);
  color: #e2e8f0;
}
.dark[_nghost-ng-c2853388401]   .modern-table[_ngcontent-ng-c2853388401]   tr[_ngcontent-ng-c2853388401]:hover, .dark   [_nghost-ng-c2853388401]   .modern-table[_ngcontent-ng-c2853388401]   tr[_ngcontent-ng-c2853388401]:hover {
  background-color: rgba(45, 212, 191, 0.04);
}
.dark[_nghost-ng-c2853388401]   .matric-badge[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .matric-badge[_ngcontent-ng-c2853388401] {
  background: rgba(15, 23, 42, 0.8);
  color: #e2e8f0;
}
.dark[_nghost-ng-c2853388401]   .school-badge[_ngcontent-ng-c2853388401], .dark   [_nghost-ng-c2853388401]   .school-badge[_ngcontent-ng-c2853388401] {
  background: rgba(45, 212, 191, 0.15);
  color: #2dd4bf;
}
.pdf-print-header[_ngcontent-ng-c2853388401], 
.pdf-print-footer[_ngcontent-ng-c2853388401] {
  display: none;
}
@media print {
  @page {
    size: A4 portrait;
    margin: 10mm 12mm 12mm 12mm;
  }
  *[_ngcontent-ng-c2853388401], 
   *[_ngcontent-ng-c2853388401]:before, 
   *[_ngcontent-ng-c2853388401]:after {
    box-sizing: border-box !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  html[_ngcontent-ng-c2853388401], 
   body[_ngcontent-ng-c2853388401] {
    background: #ffffff !important;
    color: #0f172a !important;
    font-family:
      "Plus Jakarta Sans",
      "Segoe UI",
      Arial,
      sans-serif !important;
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
  }
  app-sidebar[_ngcontent-ng-c2853388401], 
   .ambient-glow[_ngcontent-ng-c2853388401], 
   .dashboard-header[_ngcontent-ng-c2853388401], 
   .report-controls-card[_ngcontent-ng-c2853388401], 
   .report-toolbar[_ngcontent-ng-c2853388401], 
   .export-actions[_ngcontent-ng-c2853388401], 
   .table-interactive-controls[_ngcontent-ng-c2853388401], 
   .error-banner[_ngcontent-ng-c2853388401] {
    display: none !important;
  }
  .admin-layout[_ngcontent-ng-c2853388401] {
    display: block !important;
    background: #ffffff !important;
    min-height: auto !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .main-content[_ngcontent-ng-c2853388401] {
    margin: 0 auto !important;
    margin-left: 0 !important;
    margin-right: 0 !important;
    padding: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    background: #ffffff !important;
    overflow: visible !important;
  }
  .dashboard-wrapper[_ngcontent-ng-c2853388401] {
    padding: 0 !important;
    margin: 0 auto !important;
    max-width: 100% !important;
    background: transparent !important;
  }
  .report-container[_ngcontent-ng-c2853388401] {
    width: 100% !important;
    max-width: 820px !important;
    margin: 0 auto !important;
    padding: 0 !important;
    background: #ffffff !important;
  }
  .pdf-print-header[_ngcontent-ng-c2853388401] {
    display: block !important;
    margin-bottom: 16px !important;
    padding-bottom: 12px !important;
    border-bottom: 2.5px solid #0f766e !important;
    text-align: center !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .pdf-header-masthead[_ngcontent-ng-c2853388401] {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    margin-bottom: 10px !important;
    text-align: left !important;
  }
  .pdf-institution[_ngcontent-ng-c2853388401] {
    font-size: 10.5px !important;
    font-weight: 800 !important;
    color: #0f766e !important;
    letter-spacing: 1.5px !important;
    text-transform: uppercase !important;
    display: block !important;
    margin-bottom: 2px !important;
  }
  .pdf-sys-title[_ngcontent-ng-c2853388401] {
    font-size: 10px !important;
    font-weight: 700 !important;
    color: #475569 !important;
    letter-spacing: 0.5px !important;
    margin: 0 0 3px 0 !important;
    text-transform: uppercase !important;
  }
  .pdf-doc-title[_ngcontent-ng-c2853388401] {
    font-size: 16px !important;
    font-weight: 800 !important;
    color: #0f172a !important;
    margin: 0 !important;
    letter-spacing: -0.3px !important;
  }
  .pdf-badge-confidential[_ngcontent-ng-c2853388401] {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-end !important;
    background: #f1f5f9 !important;
    border: 1px solid #cbd5e1 !important;
    padding: 5px 10px !important;
    border-radius: 6px !important;
    font-size: 8px !important;
    font-weight: 800 !important;
    color: #334155 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
  }
  .pdf-meta-summary-card[_ngcontent-ng-c2853388401] {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    gap: 8px !important;
    background: #f8fafc !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 8px !important;
    padding: 8px 12px !important;
    text-align: center !important;
  }
  .pdf-meta-col[_ngcontent-ng-c2853388401] {
    display: flex !important;
    flex-direction: column !important;
    gap: 2px !important;
  }
  .meta-caption[_ngcontent-ng-c2853388401] {
    font-size: 7.5px !important;
    font-weight: 800 !important;
    color: #64748b !important;
    letter-spacing: 0.5px !important;
    text-transform: uppercase !important;
  }
  .meta-heading[_ngcontent-ng-c2853388401] {
    font-size: 10px !important;
    font-weight: 800 !important;
    color: #0f172a !important;
  }
  .metrics-grid[_ngcontent-ng-c2853388401] {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    gap: 10px !important;
    margin: 0 0 16px 0 !important;
    width: 100% !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .metric-card[_ngcontent-ng-c2853388401] {
    background: #f8fafc !important;
    border: 1.5px solid #cbd5e1 !important;
    border-radius: 8px !important;
    padding: 10px 10px !important;
    box-shadow: none !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .metric-card-header[_ngcontent-ng-c2853388401] {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    margin-bottom: 4px !important;
  }
  .metric-label[_ngcontent-ng-c2853388401] {
    font-size: 8px !important;
    font-weight: 800 !important;
    color: #475569 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
  }
  .metric-tag[_ngcontent-ng-c2853388401] {
    font-size: 7px !important;
    padding: 1px 4px !important;
    border-radius: 3px !important;
  }
  .metric-value[_ngcontent-ng-c2853388401] {
    font-size: 18px !important;
    font-weight: 800 !important;
    color: #0f172a !important;
    margin-bottom: 2px !important;
  }
  .metric-value.text-forest[_ngcontent-ng-c2853388401] {
    color: #0f766e !important;
  }
  .metric-value.text-green[_ngcontent-ng-c2853388401] {
    color: #16a34a !important;
  }
  .metric-value.text-red[_ngcontent-ng-c2853388401] {
    color: #dc2626 !important;
  }
  .metric-value.text-muted-dark[_ngcontent-ng-c2853388401] {
    color: #334155 !important;
  }
  .metric-subtext[_ngcontent-ng-c2853388401] {
    font-size: 7.5px !important;
    color: #64748b !important;
    font-weight: 600 !important;
  }
  .charts-layout[_ngcontent-ng-c2853388401] {
    display: grid !important;
    grid-template-columns: 1.35fr 1fr !important;
    gap: 14px !important;
    margin-bottom: 16px !important;
    width: 100% !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .chart-card[_ngcontent-ng-c2853388401] {
    background: #ffffff !important;
    border: 1.5px solid #cbd5e1 !important;
    border-radius: 8px !important;
    padding: 12px 14px !important;
    box-shadow: none !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .chart-header-row[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
    font-size: 11px !important;
    font-weight: 800 !important;
    color: #0f172a !important;
    margin: 0 !important;
  }
  .chart-sub-label[_ngcontent-ng-c2853388401] {
    font-size: 7.5px !important;
    color: #64748b !important;
  }
  .chart-badge[_ngcontent-ng-c2853388401] {
    background: #e6f4ea !important;
    color: #0f766e !important;
    font-size: 8px !important;
    font-weight: 800 !important;
    padding: 2px 5px !important;
  }
  .chart-svg-container[_ngcontent-ng-c2853388401] {
    height: 125px !important;
    margin-top: 6px !important;
  }
  .svg-bar-rect[_ngcontent-ng-c2853388401] {
    fill: #0f766e !important;
  }
  .bar-val-svg[_ngcontent-ng-c2853388401] {
    font-size: 9px !important;
    font-weight: 800 !important;
    fill: #0f172a !important;
  }
  .bar-lbl-svg[_ngcontent-ng-c2853388401] {
    font-size: 8px !important;
    font-weight: 700 !important;
    fill: #475569 !important;
  }
  .chart-grid-line[_ngcontent-ng-c2853388401] {
    stroke: #e2e8f0 !important;
  }
  .chart-baseline[_ngcontent-ng-c2853388401] {
    stroke: #cbd5e1 !important;
  }
  .pie-chart-placeholder[_ngcontent-ng-c2853388401] {
    flex-direction: row !important;
    justify-content: space-around !important;
    align-items: center !important;
    gap: 12px !important;
    margin-top: 4px !important;
  }
  .donut-svg-wrapper[_ngcontent-ng-c2853388401] {
    padding: 0 !important;
  }
  .donut-svg[_ngcontent-ng-c2853388401] {
    width: 95px !important;
    height: 95px !important;
  }
  .donut-track[_ngcontent-ng-c2853388401] {
    stroke: #f1f5f9 !important;
  }
  .donut-center-total[_ngcontent-ng-c2853388401] {
    font-size: 15px !important;
    fill: #0f172a !important;
  }
  .donut-center-label[_ngcontent-ng-c2853388401] {
    font-size: 7px !important;
    fill: #64748b !important;
  }
  .legend[_ngcontent-ng-c2853388401] {
    display: flex !important;
    flex-direction: column !important;
    gap: 4px !important;
  }
  .legend-item[_ngcontent-ng-c2853388401] {
    font-size: 8px !important;
    color: #1e293b !important;
    padding: 1px 0 !important;
  }
  .legend-name[_ngcontent-ng-c2853388401] {
    font-size: 8px !important;
  }
  .legend-count[_ngcontent-ng-c2853388401] {
    font-size: 8px !important;
  }
  .dot[_ngcontent-ng-c2853388401] {
    width: 6.5px !important;
    height: 6.5px !important;
  }
  .table-card[_ngcontent-ng-c2853388401] {
    background: #ffffff !important;
    border: 1.5px solid #cbd5e1 !important;
    border-radius: 8px !important;
    padding: 12px 14px !important;
    box-shadow: none !important;
    margin-top: 14px !important;
    width: 100% !important;
  }
  .table-header-row[_ngcontent-ng-c2853388401]   h3[_ngcontent-ng-c2853388401] {
    font-size: 11.5px !important;
    font-weight: 800 !important;
    color: #0f172a !important;
    margin-bottom: 2px !important;
  }
  .table-subtitle[_ngcontent-ng-c2853388401] {
    font-size: 8px !important;
    color: #64748b !important;
    margin-bottom: 8px !important;
  }
  .modern-table[_ngcontent-ng-c2853388401] {
    width: 100% !important;
    font-size: 7.5px !important;
    border-collapse: collapse !important;
  }
  .modern-table[_ngcontent-ng-c2853388401]   th[_ngcontent-ng-c2853388401] {
    background: #f1f5f9 !important;
    color: #1e293b !important;
    font-weight: 800 !important;
    border-bottom: 2px solid #94a3b8 !important;
    padding: 5px 3px !important;
    text-align: left !important;
    font-size: 7.5px !important;
    text-transform: uppercase !important;
    letter-spacing: 0.3px !important;
  }
  .modern-table[_ngcontent-ng-c2853388401]   td[_ngcontent-ng-c2853388401] {
    padding: 4px 3px !important;
    border-bottom: 1px solid #e2e8f0 !important;
    color: #0f172a !important;
    font-size: 7.5px !important;
  }
  .modern-table[_ngcontent-ng-c2853388401]   tr[_ngcontent-ng-c2853388401] {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .modern-table[_ngcontent-ng-c2853388401]   tr[_ngcontent-ng-c2853388401]:nth-child(even) {
    background-color: #f8fafc !important;
  }
  .matric-badge[_ngcontent-ng-c2853388401] {
    background: #e2e8f0 !important;
    color: #0f172a !important;
    font-size: 7px !important;
    padding: 1px 3px !important;
    border: 1px solid #cbd5e1 !important;
  }
  .school-badge[_ngcontent-ng-c2853388401] {
    background: #e0f2fe !important;
    color: #0369a1 !important;
    font-size: 7px !important;
    padding: 1px 4px !important;
    border: 1px solid #bae6fd !important;
  }
  .status-pill[_ngcontent-ng-c2853388401] {
    font-size: 6.5px !important;
    padding: 1px 4px !important;
  }
  .status-pill.completed[_ngcontent-ng-c2853388401] {
    background: #DCFCE7 !important;
    color: #16A34A !important;
    border: 1px solid #86efac !important;
  }
  .status-pill.no_show[_ngcontent-ng-c2853388401], 
   .status-pill.no-show[_ngcontent-ng-c2853388401] {
    background: #EDE9FE !important;
    color: #7C3AED !important;
    border: 1px solid #ddd6fe !important;
  }
  .status-pill.cancelled[_ngcontent-ng-c2853388401], 
   .status-pill.canceled[_ngcontent-ng-c2853388401] {
    background: #F3F4F6 !important;
    color: #6B7280 !important;
    border: 1px solid #e5e7eb !important;
  }
  .status-pill.rejected[_ngcontent-ng-c2853388401] {
    background: #FEE2E2 !important;
    color: #DC2626 !important;
    border: 1px solid #fca5a5 !important;
  }
  .status-pill.confirmed[_ngcontent-ng-c2853388401] {
    background: #DBEAFE !important;
    color: #2563EB !important;
    border: 1px solid #bfdbfe !important;
  }
  .status-pill.pending[_ngcontent-ng-c2853388401] {
    background: #FEF3C7 !important;
    color: #D97706 !important;
    border: 1px solid #fde68a !important;
  }
  .status-pill.reschedule_pending[_ngcontent-ng-c2853388401], 
   .status-pill.reschedule-pending[_ngcontent-ng-c2853388401], 
   .status-pill.reschedule_request[_ngcontent-ng-c2853388401], 
   .status-pill.reschedule-request[_ngcontent-ng-c2853388401] {
    background: #CCFBF1 !important;
    color: #0F766E !important;
    border: 1px solid #99f6e4 !important;
  }
  .pdf-print-footer[_ngcontent-ng-c2853388401] {
    display: flex !important;
    justify-content: space-between !important;
    margin-top: 16px !important;
    padding-top: 8px !important;
    border-top: 1.5px solid #cbd5e1 !important;
    font-size: 7px !important;
    font-weight: 700 !important;
    color: #64748b !important;
    text-transform: uppercase !important;
    letter-spacing: 0.5px !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
}
/*# sourceMappingURL=/analytics-reports.css.map */</style><style ng-app-id="ng">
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
</script><script>window.__jsaction_bootstrap(document.body,"ng",["input","compositionstart","compositionend","change","click"],["blur"]);</script>
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-analytics-reports _nghost-ng-c2853388401="" ngh="1"><div _ngcontent-ng-c2853388401="" class="admin-layout"><app-sidebar _ngcontent-ng-c2853388401="" _nghost-ng-c578586610="" ngh="0"><aside _ngcontent-ng-c578586610="" class="sidebar"><div _ngcontent-ng-c578586610="" class="sidebar-header"><div _ngcontent-ng-c578586610="" class="brand-icon">AL</div><h2 _ngcontent-ng-c578586610="">ALCAS</h2><span _ngcontent-ng-c578586610="" class="role-badge">Admin</span></div><nav _ngcontent-ng-c578586610="" class="sidebar-nav"><a _ngcontent-ng-c578586610="" routerlink="/admin" routerlinkactive="active" class="nav-item" href="/admin" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c578586610="">Overview</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/users" routerlinkactive="active" class="nav-item" href="/admin/users" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c578586610="">User Management</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/logs" routerlinkactive="active" class="nav-item" href="/admin/logs" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c578586610="">Consultation Logs</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/attendance" routerlinkactive="active" class="nav-item" href="/admin/attendance" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg><span _ngcontent-ng-c578586610="">Attendance Tracking</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/analytics" routerlinkactive="active" class="nav-item active" href="/admin/analytics" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c578586610="">Analytics &amp; Reports</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/broadcasts" routerlinkactive="active" class="nav-item" href="/admin/broadcasts" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg><span _ngcontent-ng-c578586610="">Announcements</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/settings" routerlinkactive="active" class="nav-item" href="/admin/settings" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span _ngcontent-ng-c578586610="">System Settings</span></a><div _ngcontent-ng-c578586610="" class="notif-sidebar-container"><button _ngcontent-ng-c578586610="" title="Toggle Quick Drawer Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="notif-left"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c578586610="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c578586610="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c578586610="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c578586610="" class="sidebar-footer"><button _ngcontent-ng-c578586610="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c578586610="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c578586610="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="drawer-header"><div _ngcontent-ng-c578586610="" class="drawer-title-area"><div _ngcontent-ng-c578586610="" class="title-with-badge"><h3 _ngcontent-ng-c578586610="">Notifications</h3><!--container--></div><p _ngcontent-ng-c578586610="" class="drawer-subtitle">System alerts, user signups, and consultation activities</p></div><div _ngcontent-ng-c578586610="" class="drawer-header-actions"><div _ngcontent-ng-c578586610="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c578586610="" class="switch-label">On</span><div _ngcontent-ng-c578586610="" class="toggle-pill on"><span _ngcontent-ng-c578586610="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c578586610="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><!--container--><div _ngcontent-ng-c578586610="" class="drawer-body"><!--container--><div _ngcontent-ng-c578586610="" class="drawer-empty-state"><div _ngcontent-ng-c578586610="" class="empty-icon-wrap"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c578586610="">All Caught Up!</h4><p _ngcontent-ng-c578586610="">You have no pending admin notifications at the moment.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div></app-sidebar><main _ngcontent-ng-c2853388401="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c2853388401="" class="ambient-glow"></div><div _ngcontent-ng-c2853388401="" class="dashboard-wrapper relative z-10"><div _ngcontent-ng-c2853388401="" class="dashboard-header glass-header"><div _ngcontent-ng-c2853388401=""><h1 _ngcontent-ng-c2853388401="" class="page-title">Advanced Analytics &amp; Reports</h1><p _ngcontent-ng-c2853388401="" class="page-subtitle">Generate verified school-based reports and export actual database analytics.</p></div></div><div _ngcontent-ng-c2853388401="" class="report-controls-card glass-card"><div _ngcontent-ng-c2853388401="" class="controls-grid"><div _ngcontent-ng-c2853388401="" class="form-group"><label _ngcontent-ng-c2853388401="">Start Date</label><input _ngcontent-ng-c2853388401="" type="date" class="modern-input ng-untouched ng-pristine ng-valid" value="2026-10-16" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c2853388401="" class="form-group"><label _ngcontent-ng-c2853388401="">End Date</label><input _ngcontent-ng-c2853388401="" type="date" class="modern-input ng-untouched ng-pristine ng-valid" value="2026-11-15" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c2853388401="" class="form-group"><label _ngcontent-ng-c2853388401="">School Filter</label><select _ngcontent-ng-c2853388401="" class="modern-select ng-untouched ng-pristine ng-valid" jsaction="change:;blur:;"><option _ngcontent-ng-c2853388401="" value="ALL">All Schools</option><!--container--></select></div><div _ngcontent-ng-c2853388401="" class="form-actions"><button _ngcontent-ng-c2853388401="" class="btn-premium-solid" jsaction="click:;"> Generate Report </button></div></div></div><div _ngcontent-ng-c2853388401="" class="error-banner glass-card"><p _ngcontent-ng-c2853388401="">Failed to generate report from database. Please try again.</p></div><!--container--><!--container--></div></main></div></app-analytics-reports><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"52":"t8","53":"t9","55":"t10","56":"t11","63":"t12","70":"t13","81":"t14","83":"t15","84":"t16"},"c":{"52":[],"53":[],"55":[{"i":"t10","r":3,"e":{"0":2}}],"56":[],"63":[],"70":[],"81":[],"83":[],"84":[{"i":"t16","r":5,"e":{"0":4},"t":{"1":"t17","2":"t18","3":"t19"},"c":{"1":[{"i":"t17","r":1}],"2":[],"3":[]}}]}},{"t":{"27":"t20","31":"t21","32":"t22"},"c":{"27":[],"31":[{"i":"t21","r":1}],"32":[]}},{"c":{"0":[{"i":"c2853388401","r":1}]}}]}</script></body></html>`;