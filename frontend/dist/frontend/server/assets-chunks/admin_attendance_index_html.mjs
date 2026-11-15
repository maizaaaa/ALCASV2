export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.admin-layout[_ngcontent-ng-c2451293599] {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
}
.main-content[_ngcontent-ng-c2451293599] {
  flex: 1;
  overflow-y: auto;
  position: relative;
  background-color: #f8fafc;
}
.dashboard-modern-bg[_ngcontent-ng-c2451293599] {
  background-color: #f8fafc;
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 32px 32px;
  position: relative;
}
.ambient-glow[_ngcontent-ng-c2451293599] {
  position: absolute;
  top: -100px;
  left: 100px;
  width: 500px;
  height: 500px;
  background:
    radial-gradient(
      circle,
      rgba(20, 184, 166, 0.1) 0%,
      transparent 70%);
  z-index: 0;
}
.dashboard-wrapper[_ngcontent-ng-c2451293599] {
  padding: 32px;
}
.dashboard-header[_ngcontent-ng-c2451293599] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
}
.page-title[_ngcontent-ng-c2451293599] {
  font-size: 32px;
  font-weight: 800;
  color: #0B191E;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c2451293599] {
  color: #64748b;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.glass-card[_ngcontent-ng-c2451293599] {
  background: rgba(255, 255, 255, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(13, 34, 25, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.stats-grid[_ngcontent-ng-c2451293599] {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
}
.stat-card[_ngcontent-ng-c2451293599] {
  padding: 24px;
}
.stat-title[_ngcontent-ng-c2451293599] {
  font-size: 13px;
  color: #64748b;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.stat-value[_ngcontent-ng-c2451293599] {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -1.5px;
  margin-top: 8px;
  color: #0d2219;
}
.alert-border[_ngcontent-ng-c2451293599] {
  border: 1px solid rgba(239, 68, 68, 0.2);
}
.text-red[_ngcontent-ng-c2451293599] {
  color: #dc2626 !important;
}
.text-orange[_ngcontent-ng-c2451293599] {
  color: #ea580c !important;
}
.positive[_ngcontent-ng-c2451293599] {
  color: #059669 !important;
}
.controls-card[_ngcontent-ng-c2451293599] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  margin-bottom: 20px;
  border-radius: 14px;
  gap: 12px;
}
.tabs-container[_ngcontent-ng-c2451293599] {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.tabs-container[_ngcontent-ng-c2451293599]::-webkit-scrollbar {
  display: none;
}
.tab-btn[_ngcontent-ng-c2451293599] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: 1px solid transparent;
  padding: 6px 12px;
  border-radius: 20px;
  color: #64748b;
  font-weight: 600;
  font-size: 13px;
  line-height: 1.25;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition: all 0.18s ease;
  font-family: inherit;
}
.tab-btn[_ngcontent-ng-c2451293599]:hover {
  background: #f1f5f9;
  color: #1e293b;
}
.tab-btn.active[_ngcontent-ng-c2451293599] {
  background: #ecfdf5;
  color: #059669;
  border-color: #a7f3d0;
  box-shadow: 0 1px 3px rgba(5, 150, 105, 0.1);
}
.tab-count[_ngcontent-ng-c2451293599] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5.5px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  background: #e2e8f0;
  color: #475569;
  transition: all 0.18s ease;
}
.tab-btn[_ngcontent-ng-c2451293599]:hover   .tab-count[_ngcontent-ng-c2451293599] {
  background: #cbd5e1;
  color: #1e293b;
}
.tab-btn.active[_ngcontent-ng-c2451293599]   .tab-count[_ngcontent-ng-c2451293599] {
  background: #059669;
  color: #ffffff;
}
.search-container[_ngcontent-ng-c2451293599] {
  position: relative;
  width: 280px;
  flex-shrink: 0;
}
.search-icon[_ngcontent-ng-c2451293599] {
  position: absolute;
  left: 11px;
  top: 50%;
  transform: translateY(-50%);
  width: 15px;
  height: 15px;
  color: #94a3b8;
  pointer-events: none;
  transition: color 0.18s ease;
}
.search-input[_ngcontent-ng-c2451293599] {
  width: 100%;
  padding: 6.5px 12px 6.5px 33px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 12.5px;
  line-height: 1.4;
  box-sizing: border-box;
  outline: none;
  transition: all 0.18s ease;
  background: rgba(255, 255, 255, 0.85);
  color: #1e293b;
}
.search-input[_ngcontent-ng-c2451293599]::placeholder {
  color: #94a3b8;
  font-size: 12px;
}
.search-input[_ngcontent-ng-c2451293599]:focus {
  border-color: #059669;
  box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.12);
  background: #ffffff;
}
.search-container[_ngcontent-ng-c2451293599]:focus-within   .search-icon[_ngcontent-ng-c2451293599] {
  color: #059669;
}
.content-card[_ngcontent-ng-c2451293599] {
  overflow: hidden;
  padding: 24px;
}
.table-container[_ngcontent-ng-c2451293599] {
  overflow-x: auto;
}
.sophisticated-table[_ngcontent-ng-c2451293599] {
  width: 100%;
  border-collapse: collapse;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   th[_ngcontent-ng-c2451293599], 
.sophisticated-table[_ngcontent-ng-c2451293599]   td[_ngcontent-ng-c2451293599] {
  text-align: left;
  padding: 16px 20px;
  vertical-align: middle;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   th[_ngcontent-ng-c2451293599] {
  color: #5f6b7a;
  font-size: 11px;
  text-transform: uppercase;
  border-bottom: 2px solid #e2e8f0;
  letter-spacing: 0.5px;
  font-weight: 700;
  text-align: center;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   td[_ngcontent-ng-c2451293599] {
  border-bottom: 1px solid #e2e8f0;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   tbody[_ngcontent-ng-c2451293599]   tr[_ngcontent-ng-c2451293599]:last-child   td[_ngcontent-ng-c2451293599] {
  border-bottom: none;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   th[_ngcontent-ng-c2451293599]:last-child, 
.sophisticated-table[_ngcontent-ng-c2451293599]   td.actions-cell[_ngcontent-ng-c2451293599] {
  text-align: center !important;
  display: table-cell !important;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   tbody[_ngcontent-ng-c2451293599]   tr[_ngcontent-ng-c2451293599] {
  transition: background-color 0.2s ease;
}
.sophisticated-table[_ngcontent-ng-c2451293599]   tbody[_ngcontent-ng-c2451293599]   tr[_ngcontent-ng-c2451293599]:hover {
  background-color: rgba(248, 250, 252, 0.8);
}
.row-alert[_ngcontent-ng-c2451293599] {
  background-color: rgba(254, 242, 242, 0.4) !important;
}
.student-name[_ngcontent-ng-c2451293599] {
  font-weight: 700;
  color: #1f2937;
}
.student-matric[_ngcontent-ng-c2451293599] {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
  font-family: monospace;
}
.lecturer-name[_ngcontent-ng-c2451293599] {
  font-weight: 600;
  color: #334155;
}
.session-date[_ngcontent-ng-c2451293599] {
  font-size: 13px;
  color: #64748b;
  margin-top: 2px;
}
.notes-cell[_ngcontent-ng-c2451293599] {
  font-size: 13px;
  color: #475569;
  max-width: 200px;
  font-style: italic;
}
.status-badge[_ngcontent-ng-c2451293599] {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: inline-block;
}
.status-badge.present[_ngcontent-ng-c2451293599] {
  background: #ecfdf5;
  color: #059669;
  border: 1px solid #d1fae5;
}
.status-badge.no-show[_ngcontent-ng-c2451293599], 
.status-badge.no_show[_ngcontent-ng-c2451293599], 
.status-badge.lecturer-no-show[_ngcontent-ng-c2451293599], 
.status-badge.text-violet-600[_ngcontent-ng-c2451293599] {
  background: #EDE9FE;
  color: #7C3AED;
  border: 1px solid rgba(124, 58, 237, 0.25);
}
.status-badge.excused[_ngcontent-ng-c2451293599] {
  background: #fffbeb;
  color: #d97706;
  border: 1px solid #fef3c7;
}
.tab-count-badge[_ngcontent-ng-c2451293599] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 7px;
  font-size: 11px;
  font-weight: 700;
  border-radius: 9999px;
  background-color: #EDE9FE;
  color: #7C3AED;
  margin-left: 4px;
}
.empty-state[_ngcontent-ng-c2451293599] {
  text-align: center !important;
  padding: 40px 20px !important;
  color: #64748b;
  font-size: 14px;
  font-weight: 500;
}
.action-group[_ngcontent-ng-c2451293599] {
  display: flex;
  gap: 8px;
  justify-content: center !important;
}
.action-btn[_ngcontent-ng-c2451293599] {
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}
.warning-btn[_ngcontent-ng-c2451293599] {
  background: #fef2f2;
  color: #ef4444;
}
.warning-btn[_ngcontent-ng-c2451293599]:hover {
  background: #fee2e2;
  transform: translateY(-1px);
}
.excuse-btn[_ngcontent-ng-c2451293599] {
  background: #fffbeb;
  color: #d97706;
}
.excuse-btn[_ngcontent-ng-c2451293599]:hover {
  background: #dbd564;
  transform: translateY(-1px);
}
.text-muted[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
  font-size: 13px;
  font-style: italic;
  display: block;
  text-align: center;
}
.action-status-pill[_ngcontent-ng-c2451293599] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0 auto;
}
.action-status-pill.warning-pill[_ngcontent-ng-c2451293599] {
  background: #ffebeb;
  color: #8b0707;
  border: 1px solid #fd8a8a;
}
.action-status-pill.excused-pill[_ngcontent-ng-c2451293599] {
  background: #fffbeb;
  color: #d97706;
  border: 1px solid #fef3c7;
}
.dark[_nghost-ng-c2451293599]   .action-status-pill.warning-pill[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .action-status-pill.warning-pill[_ngcontent-ng-c2451293599] {
  background: #ffebeb;
  color: #8b0707;
  border: 1px solid #fd8a8a;
}
.dark[_nghost-ng-c2451293599]   .action-status-pill.excused-pill[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .action-status-pill.excused-pill[_ngcontent-ng-c2451293599] {
  background: rgba(148, 163, 184, 0.1);
  color: #94a3b8;
  border-color: rgba(148, 163, 184, 0.2);
}
.empty-state[_ngcontent-ng-c2451293599] {
  text-align: center !important;
  color: #64748b;
  padding: 40px !important;
  font-style: italic;
}
.dark[_nghost-ng-c2451293599]   .admin-layout[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .admin-layout[_ngcontent-ng-c2451293599] {
  background:
    radial-gradient(
      circle at top right,
      #0a2d36 0%,
      #031317 50%,
      #020a0d 100%);
}
.dark[_nghost-ng-c2451293599]   .main-content[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .main-content[_ngcontent-ng-c2451293599] {
  background-color: transparent;
}
.dark[_nghost-ng-c2451293599]   .ambient-glow[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .ambient-glow[_ngcontent-ng-c2451293599] {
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
.dark[_nghost-ng-c2451293599]   .dashboard-modern-bg[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .dashboard-modern-bg[_ngcontent-ng-c2451293599] {
  background-image: radial-gradient(rgba(45, 212, 191, 0.12) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
  background-color: transparent;
}
.dark[_nghost-ng-c2451293599]   .page-title[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .page-title[_ngcontent-ng-c2451293599] {
  background:
    linear-gradient(
      135deg,
      #ffffff 40%,
      #a5f3fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}
.dark[_nghost-ng-c2451293599]   .page-subtitle[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .page-subtitle[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2451293599]   .glass-card[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .glass-card[_ngcontent-ng-c2451293599] {
  background: rgba(9, 29, 36, 0.65);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(45, 212, 191, 0.15);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c2451293599]   .glass-card[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .glass-card[_ngcontent-ng-c2451293599]:hover {
  border-color: rgba(45, 212, 191, 0.35);
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c2451293599]   .stat-title[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .stat-title[_ngcontent-ng-c2451293599] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2451293599]   .stat-title.text-red[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .stat-title.text-red[_ngcontent-ng-c2451293599] {
  color: #f87171 !important;
}
.dark[_nghost-ng-c2451293599]   .stat-value[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .stat-value[_ngcontent-ng-c2451293599] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2451293599]   .stat-value.text-red[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .stat-value.text-red[_ngcontent-ng-c2451293599] {
  color: #f87171 !important;
}
.dark[_nghost-ng-c2451293599]   .stat-value.text-orange[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .stat-value.text-orange[_ngcontent-ng-c2451293599] {
  color: #fb923c !important;
}
.dark[_nghost-ng-c2451293599]   .stat-value.positive[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .stat-value.positive[_ngcontent-ng-c2451293599] {
  color: #34d399 !important;
}
.dark[_nghost-ng-c2451293599]   .glass-card.alert-border[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .glass-card.alert-border[_ngcontent-ng-c2451293599] {
  border: 1px solid rgba(239, 68, 68, 0.3);
}
.dark[_nghost-ng-c2451293599]   .glass-card.alert-border[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .glass-card.alert-border[_ngcontent-ng-c2451293599]:hover {
  border-color: rgba(239, 68, 68, 0.5);
  box-shadow: 0 20px 40px -15px rgba(239, 68, 68, 0.15);
}
.dark[_nghost-ng-c2451293599]   .tab-btn[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .tab-btn[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2451293599]   .tab-btn[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .tab-btn[_ngcontent-ng-c2451293599]:hover {
  color: #2dd4bf;
  background: rgba(255, 255, 255, 0.02);
}
.dark[_nghost-ng-c2451293599]   .tab-btn.active[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .tab-btn.active[_ngcontent-ng-c2451293599] {
  background-color: rgba(16, 185, 129, 0.15);
  color: #34d399;
  border-color: rgba(45, 212, 191, 0.3);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}
.dark[_nghost-ng-c2451293599]   .tab-count[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .tab-count[_ngcontent-ng-c2451293599] {
  background: rgba(255, 255, 255, 0.08);
  color: #94a3b8;
}
.dark[_nghost-ng-c2451293599]   .tab-btn.active[_ngcontent-ng-c2451293599]   .tab-count[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .tab-btn.active[_ngcontent-ng-c2451293599]   .tab-count[_ngcontent-ng-c2451293599] {
  background: #059669;
  color: #ffffff;
}
.dark[_nghost-ng-c2451293599]   .search-icon[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .search-icon[_ngcontent-ng-c2451293599] {
  color: #64748b;
}
.dark[_nghost-ng-c2451293599]   .search-input[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .search-input[_ngcontent-ng-c2451293599] {
  background-color: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c2451293599]   .search-input[_ngcontent-ng-c2451293599]:focus, .dark   [_nghost-ng-c2451293599]   .search-input[_ngcontent-ng-c2451293599]:focus {
  border-color: #2dd4bf;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2451293599]   .sophisticated-table[_ngcontent-ng-c2451293599]   th[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .sophisticated-table[_ngcontent-ng-c2451293599]   th[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2451293599]   .sophisticated-table[_ngcontent-ng-c2451293599]   td[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .sophisticated-table[_ngcontent-ng-c2451293599]   td[_ngcontent-ng-c2451293599] {
  color: #cbd5e1;
  border-bottom: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2451293599]   .sophisticated-table[_ngcontent-ng-c2451293599]   tbody[_ngcontent-ng-c2451293599]   tr[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .sophisticated-table[_ngcontent-ng-c2451293599]   tbody[_ngcontent-ng-c2451293599]   tr[_ngcontent-ng-c2451293599]:hover {
  background-color: rgba(45, 212, 191, 0.04);
}
.dark[_nghost-ng-c2451293599]   .row-alert[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .row-alert[_ngcontent-ng-c2451293599] {
  background-color: rgba(239, 68, 68, 0.05) !important;
}
.dark[_nghost-ng-c2451293599]   .row-alert[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .row-alert[_ngcontent-ng-c2451293599]:hover {
  background-color: rgba(239, 68, 68, 0.08) !important;
}
.dark[_nghost-ng-c2451293599]   .student-name[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .student-name[_ngcontent-ng-c2451293599] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2451293599]   .student-matric[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .student-matric[_ngcontent-ng-c2451293599] {
  color: #64748b;
}
.dark[_nghost-ng-c2451293599]   .lecturer-name[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .lecturer-name[_ngcontent-ng-c2451293599] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2451293599]   .session-date[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .session-date[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2451293599]   .notes-cell[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .notes-cell[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2451293599]   .text-muted[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .text-muted[_ngcontent-ng-c2451293599] {
  color: #64748b;
}
.dark[_nghost-ng-c2451293599]   .empty-state[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .empty-state[_ngcontent-ng-c2451293599] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2451293599]   .status-badge.present[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .status-badge.present[_ngcontent-ng-c2451293599] {
  background: rgba(16, 185, 129, 0.1);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.25);
}
.dark[_nghost-ng-c2451293599]   .status-badge.no-show[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .status-badge.no-show[_ngcontent-ng-c2451293599], 
.dark[_nghost-ng-c2451293599]   .status-badge.no_show[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .status-badge.no_show[_ngcontent-ng-c2451293599], 
.dark[_nghost-ng-c2451293599]   .status-badge.text-violet-600[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .status-badge.text-violet-600[_ngcontent-ng-c2451293599] {
  background: rgba(124, 58, 237, 0.15);
  color: #a78bfa;
  border: 1px solid rgba(124, 58, 237, 0.3);
}
.dark[_nghost-ng-c2451293599]   .status-badge.excused[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .status-badge.excused[_ngcontent-ng-c2451293599] {
  background: rgba(245, 158, 11, 0.1);
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.25);
}
.dark[_nghost-ng-c2451293599]   .warning-btn[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .warning-btn[_ngcontent-ng-c2451293599] {
  background: transparent;
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.4);
  box-shadow: 0 2px 8px rgba(239, 68, 68, 0.05);
}
.dark[_nghost-ng-c2451293599]   .warning-btn[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .warning-btn[_ngcontent-ng-c2451293599]:hover {
  background: #ef4444;
  color: #020a0d;
  border-color: #ef4444;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}
.dark[_nghost-ng-c2451293599]   .excuse-btn[_ngcontent-ng-c2451293599], .dark   [_nghost-ng-c2451293599]   .excuse-btn[_ngcontent-ng-c2451293599] {
  background: transparent;
  color: #2dd4bf;
  border: 1px solid rgba(45, 212, 191, 0.4);
  box-shadow: 0 2px 8px rgba(45, 212, 191, 0.05);
}
.dark[_nghost-ng-c2451293599]   .excuse-btn[_ngcontent-ng-c2451293599]:hover, .dark   [_nghost-ng-c2451293599]   .excuse-btn[_ngcontent-ng-c2451293599]:hover {
  background: #2dd4bf;
  color: #020a0d;
  border-color: #2dd4bf;
  box-shadow: 0 4px 12px rgba(45, 212, 191, 0.3);
}
@media (max-width: 1024px) {
  .dashboard-wrapper[_ngcontent-ng-c2451293599] {
    padding: 24px 32px;
  }
  .stats-grid[_ngcontent-ng-c2451293599] {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c2451293599] {
    padding: 20px 16px;
  }
  .dashboard-header[_ngcontent-ng-c2451293599] {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .stats-grid[_ngcontent-ng-c2451293599] {
    grid-template-columns: 1fr;
  }
  .controls-card[_ngcontent-ng-c2451293599] {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
    padding: 10px 12px;
  }
  .tabs-container[_ngcontent-ng-c2451293599] {
    overflow-x: auto;
    white-space: nowrap;
    padding-bottom: 4px;
    width: 100%;
  }
  .tab-btn[_ngcontent-ng-c2451293599] {
    flex-shrink: 0;
    text-align: center;
  }
  .search-container[_ngcontent-ng-c2451293599] {
    width: 100%;
  }
}
.modal-overlay[_ngcontent-ng-c2451293599] {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 9999;
  animation: _ngcontent-ng-c2451293599_modalFadeIn 0.2s ease-out;
}
.warning-modal-card[_ngcontent-ng-c2451293599] {
  background: #ffffff;
  border-radius: 20px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(226, 232, 240, 0.8);
  border: 1px solid #e2e8f0;
  overflow: hidden;
  animation: _ngcontent-ng-c2451293599_modalScaleUp 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes _ngcontent-ng-c2451293599_modalFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes _ngcontent-ng-c2451293599_modalScaleUp {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
.modal-header[_ngcontent-ng-c2451293599] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 24px 24px 18px 24px;
  border-bottom: 1px solid #f1f5f9;
}
.modal-title-wrap[_ngcontent-ng-c2451293599] {
  display: flex;
  align-items: center;
  gap: 14px;
}
.modal-icon-badge[_ngcontent-ng-c2451293599] {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #fef2f2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid #fee2e2;
}
.modal-title[_ngcontent-ng-c2451293599] {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}
.modal-subtitle[_ngcontent-ng-c2451293599] {
  font-size: 13px;
  color: #64748b;
  margin: 4px 0 0 0;
}
.modal-close-btn[_ngcontent-ng-c2451293599] {
  background: transparent;
  border: none;
  font-size: 26px;
  line-height: 1;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.15s ease;
}
.modal-close-btn[_ngcontent-ng-c2451293599]:hover {
  color: #0f172a;
  background: #f1f5f9;
}
.modal-body[_ngcontent-ng-c2451293599] {
  padding: 20px 24px 24px 24px;
}
.recipients-summary[_ngcontent-ng-c2451293599] {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 14px 16px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.recipient-item[_ngcontent-ng-c2451293599] {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.recipient-label[_ngcontent-ng-c2451293599] {
  font-weight: 600;
  color: #64748b;
  min-width: 90px;
}
.recipient-val[_ngcontent-ng-c2451293599] {
  font-weight: 600;
  color: #1e293b;
}
.recipient-sub[_ngcontent-ng-c2451293599] {
  color: #64748b;
  font-size: 12px;
  font-family: monospace;
}
.message-field-group[_ngcontent-ng-c2451293599] {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.field-label[_ngcontent-ng-c2451293599] {
  font-size: 13px;
  font-weight: 600;
  color: #334155;
}
.modal-textarea[_ngcontent-ng-c2451293599] {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  line-height: 1.5;
  color: #1e293b;
  resize: vertical;
  min-height: 95px;
  box-sizing: border-box;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #ffffff;
}
.modal-textarea[_ngcontent-ng-c2451293599]:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}
.field-helper[_ngcontent-ng-c2451293599] {
  font-size: 12px;
  color: #64748b;
  margin: 4px 0 0 0;
  line-height: 1.4;
}
.modal-footer[_ngcontent-ng-c2451293599] {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  background: #f8fafc;
  border-top: 1px solid #f1f5f9;
}
.btn-modal-cancel[_ngcontent-ng-c2451293599] {
  padding: 9px 18px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #475569;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn-modal-cancel[_ngcontent-ng-c2451293599]:hover:not(:disabled) {
  background: #f1f5f9;
  color: #1e293b;
}
.btn-modal-send[_ngcontent-ng-c2451293599] {
  padding: 9px 24px;
  border-radius: 10px;
  border: none;
  background: #dc2626;
  color: #ffffff;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 2px 4px rgba(220, 38, 38, 0.2);
}
.btn-modal-send[_ngcontent-ng-c2451293599]:hover:not(:disabled) {
  background: #b91c1c;
  box-shadow: 0 4px 8px rgba(220, 38, 38, 0.3);
}
.btn-modal-send[_ngcontent-ng-c2451293599]:disabled, 
.btn-modal-cancel[_ngcontent-ng-c2451293599]:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.modal-icon-badge.excuse-badge[_ngcontent-ng-c2451293599] {
  background: #fffbeb;
  color: #d97706;
  border: 1px solid #fef3c7;
}
.btn-modal-excuse[_ngcontent-ng-c2451293599] {
  padding: 9px 24px;
  border-radius: 10px;
  border: none;
  background: #d97706;
  color: #ffffff;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s ease;
  box-shadow: 0 2px 4px rgba(217, 119, 6, 0.2);
}
.btn-modal-excuse[_ngcontent-ng-c2451293599]:hover:not(:disabled) {
  background: #b45309;
  box-shadow: 0 4px 8px rgba(217, 119, 6, 0.3);
}
.btn-modal-excuse[_ngcontent-ng-c2451293599]:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.success-popup-toast[_ngcontent-ng-c2451293599] {
  position: fixed;
  top: 24px;
  right: 28px;
  background: #ffffff;
  border: 1px solid #bbf7d0;
  border-left: 5px solid #16a34a;
  border-radius: 14px;
  box-shadow: 0 14px 30px -4px rgba(15, 23, 42, 0.18), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  max-width: 440px;
  z-index: 10000;
  animation: _ngcontent-ng-c2451293599_toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes _ngcontent-ng-c2451293599_toastSlideIn {
  from {
    opacity: 0;
    transform: translateY(-16px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.success-popup-icon[_ngcontent-ng-c2451293599] {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #dcfce7;
  color: #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.success-popup-body[_ngcontent-ng-c2451293599] {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.success-popup-title[_ngcontent-ng-c2451293599] {
  font-size: 14px;
  font-weight: 700;
  color: #15803d;
}
.success-popup-text[_ngcontent-ng-c2451293599] {
  font-size: 13px;
  color: #475569;
  line-height: 1.4;
}
.success-popup-close[_ngcontent-ng-c2451293599] {
  background: transparent;
  border: none;
  font-size: 22px;
  line-height: 1;
  color: #94a3b8;
  cursor: pointer;
  padding: 4px;
  margin-left: 6px;
  border-radius: 6px;
  transition: all 0.15s ease;
}
.success-popup-close[_ngcontent-ng-c2451293599]:hover {
  color: #0f172a;
  background: #f1f5f9;
}
/*# sourceMappingURL=/attendance-tracking.css.map */</style><style ng-app-id="ng">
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
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click","input","compositionstart","compositionend"],["blur"]);</script>
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-attendance-tracking _nghost-ng-c2451293599="" ngh="1"><div _ngcontent-ng-c2451293599="" class="admin-layout"><!--container--><app-sidebar _ngcontent-ng-c2451293599="" _nghost-ng-c578586610="" ngh="0"><aside _ngcontent-ng-c578586610="" class="sidebar"><div _ngcontent-ng-c578586610="" class="sidebar-header"><div _ngcontent-ng-c578586610="" class="brand-icon">AL</div><h2 _ngcontent-ng-c578586610="">ALCAS</h2><span _ngcontent-ng-c578586610="" class="role-badge">Admin</span></div><nav _ngcontent-ng-c578586610="" class="sidebar-nav"><a _ngcontent-ng-c578586610="" routerlink="/admin" routerlinkactive="active" class="nav-item" href="/admin" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c578586610="">Overview</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/users" routerlinkactive="active" class="nav-item" href="/admin/users" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c578586610="">User Management</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/logs" routerlinkactive="active" class="nav-item" href="/admin/logs" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c578586610="">Consultation Logs</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/attendance" routerlinkactive="active" class="nav-item active" href="/admin/attendance" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg><span _ngcontent-ng-c578586610="">Attendance Tracking</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/analytics" routerlinkactive="active" class="nav-item" href="/admin/analytics" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c578586610="">Analytics &amp; Reports</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/broadcasts" routerlinkactive="active" class="nav-item" href="/admin/broadcasts" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg><span _ngcontent-ng-c578586610="">Announcements</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/settings" routerlinkactive="active" class="nav-item" href="/admin/settings" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span _ngcontent-ng-c578586610="">System Settings</span></a><div _ngcontent-ng-c578586610="" class="notif-sidebar-container"><button _ngcontent-ng-c578586610="" title="Toggle Quick Drawer Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="notif-left"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c578586610="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c578586610="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c578586610="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c578586610="" class="sidebar-footer"><button _ngcontent-ng-c578586610="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c578586610="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c578586610="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="drawer-header"><div _ngcontent-ng-c578586610="" class="drawer-title-area"><div _ngcontent-ng-c578586610="" class="title-with-badge"><h3 _ngcontent-ng-c578586610="">Notifications</h3><!--container--></div><p _ngcontent-ng-c578586610="" class="drawer-subtitle">System alerts, user signups, and consultation activities</p></div><div _ngcontent-ng-c578586610="" class="drawer-header-actions"><div _ngcontent-ng-c578586610="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c578586610="" class="switch-label">On</span><div _ngcontent-ng-c578586610="" class="toggle-pill on"><span _ngcontent-ng-c578586610="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c578586610="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><!--container--><div _ngcontent-ng-c578586610="" class="drawer-body"><!--container--><div _ngcontent-ng-c578586610="" class="drawer-empty-state"><div _ngcontent-ng-c578586610="" class="empty-icon-wrap"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c578586610="">All Caught Up!</h4><p _ngcontent-ng-c578586610="">You have no pending admin notifications at the moment.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div></app-sidebar><main _ngcontent-ng-c2451293599="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c2451293599="" class="ambient-glow"></div><div _ngcontent-ng-c2451293599="" class="dashboard-wrapper relative z-10"><div _ngcontent-ng-c2451293599="" class="dashboard-header glass-header"><div _ngcontent-ng-c2451293599=""><h1 _ngcontent-ng-c2451293599="" class="page-title">Attendance &amp; No-Shows</h1><p _ngcontent-ng-c2451293599="" class="page-subtitle">Monitor student participation and flag frequent absentees.</p></div></div><div _ngcontent-ng-c2451293599="" class="stats-grid"><div _ngcontent-ng-c2451293599="" class="stat-card glass-card"><div _ngcontent-ng-c2451293599="" class="stat-title">Overall Attendance</div><div _ngcontent-ng-c2451293599="" class="stat-value positive">0%</div></div><div _ngcontent-ng-c2451293599="" class="stat-card glass-card alert-border"><div _ngcontent-ng-c2451293599="" class="stat-title text-red">Total No-Shows</div><div _ngcontent-ng-c2451293599="" class="stat-value text-red">0</div></div><div _ngcontent-ng-c2451293599="" class="stat-card glass-card"><div _ngcontent-ng-c2451293599="" class="stat-title">Warnings Issued</div><div _ngcontent-ng-c2451293599="" class="stat-value text-orange">0</div></div></div><div _ngcontent-ng-c2451293599="" class="controls-card glass-card"><div _ngcontent-ng-c2451293599="" class="tabs-container"><button _ngcontent-ng-c2451293599="" type="button" class="tab-btn active" jsaction="click:;"><span _ngcontent-ng-c2451293599="">All Records</span><span _ngcontent-ng-c2451293599="" class="tab-count">0</span></button><button _ngcontent-ng-c2451293599="" type="button" class="tab-btn" jsaction="click:;"><span _ngcontent-ng-c2451293599="">Present</span></button><button _ngcontent-ng-c2451293599="" type="button" class="tab-btn" jsaction="click:;"><span _ngcontent-ng-c2451293599="">Student No-Shows</span></button><button _ngcontent-ng-c2451293599="" type="button" class="tab-btn" jsaction="click:;"><span _ngcontent-ng-c2451293599="">Lecturer No-Shows</span></button><button _ngcontent-ng-c2451293599="" type="button" class="tab-btn" jsaction="click:;"><span _ngcontent-ng-c2451293599="">Excused</span></button></div><div _ngcontent-ng-c2451293599="" class="search-container"><svg _ngcontent-ng-c2451293599="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="search-icon"><path _ngcontent-ng-c2451293599="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg><input _ngcontent-ng-c2451293599="" type="text" placeholder="Search Student Name, Matric or Lecturer..." class="search-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div></div><div _ngcontent-ng-c2451293599="" class="content-card glass-card"><div _ngcontent-ng-c2451293599="" class="table-container"><table _ngcontent-ng-c2451293599="" class="sophisticated-table"><thead _ngcontent-ng-c2451293599=""><tr _ngcontent-ng-c2451293599=""><th _ngcontent-ng-c2451293599="">Student Details</th><th _ngcontent-ng-c2451293599="">Session Info</th><th _ngcontent-ng-c2451293599="">Status</th><th _ngcontent-ng-c2451293599="">Notes</th><th _ngcontent-ng-c2451293599="">Administrative Action</th></tr></thead><tbody _ngcontent-ng-c2451293599=""><!--container--><tr _ngcontent-ng-c2451293599=""><td _ngcontent-ng-c2451293599="" colspan="5" class="empty-state text-red">Failed to load attendance records from database.</td></tr><!--container--><!--container--><!--container--></tbody></table></div></div></div></main><!--container--><!--container--></div></app-attendance-tracking><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"52":"t6","53":"t7","55":"t8","56":"t9","63":"t10","70":"t11","81":"t12","83":"t13","84":"t14"},"c":{"52":[],"53":[],"55":[{"i":"t8","r":3,"e":{"0":2}}],"56":[],"63":[],"70":[],"81":[],"83":[],"84":[{"i":"t14","r":5,"e":{"0":4},"t":{"1":"t15","2":"t16","3":"t17"},"c":{"1":[{"i":"t15","r":1}],"2":[],"3":[]}}]}},{"t":{"1":"t43","67":"t44","68":"t45","69":"t46","70":"t47","71":"t48","72":"t49"},"c":{"1":[],"67":[],"68":[{"i":"t45","r":1}],"69":[],"70":[],"71":[],"72":[]}},{"c":{"0":[{"i":"c2451293599","r":1}]}}]}</script></body></html>`;