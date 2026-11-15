export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
*[_ngcontent-ng-c2599823968] {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body[_ngcontent-ng-c2599823968] {
  font-family:
    "Inter",
    "Segoe UI",
    system-ui,
    sans-serif;
  background: #f8fafc;
}
.admin-layout[_ngcontent-ng-c2599823968] {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
}
.main-content[_ngcontent-ng-c2599823968] {
  flex: 1;
  overflow-y: auto;
  position: relative;
  background-color: #f8fafc;
}
.dashboard-modern-bg[_ngcontent-ng-c2599823968] {
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 24px 24px;
}
.ambient-glow[_ngcontent-ng-c2599823968] {
  position: absolute;
  top: -10%;
  left: 10%;
  width: 600px;
  height: 600px;
  background:
    radial-gradient(
      circle,
      rgba(15, 118, 110, 0.08) 0%,
      rgba(248, 250, 252, 0) 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}
.dashboard-wrapper[_ngcontent-ng-c2599823968] {
  padding: 32px 40px;
  min-height: 100vh;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
  color: #1f2937;
  position: relative;
  z-index: 1;
}
.dashboard-header[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
}
.page-title[_ngcontent-ng-c2599823968] {
  font-size: 32px;
  font-weight: 800;
  color: #0B191E;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c2599823968] {
  color: #64748b;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.header-actions[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.btn-action-trigger[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background:
    linear-gradient(
      135deg,
      #0f766e,
      #14b8a6);
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);
  transition: all 0.3s ease;
  font-family: inherit;
}
.btn-action-trigger[_ngcontent-ng-c2599823968]:hover:not(:disabled) {
  background:
    linear-gradient(
      135deg,
      #115e59,
      #0f766e);
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(15, 118, 110, 0.35);
}
.btn-action-trigger[_ngcontent-ng-c2599823968]:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.btn-action-trigger[_ngcontent-ng-c2599823968]   .icon[_ngcontent-ng-c2599823968] {
  width: 18px;
  height: 18px;
}
.system-alert-banner[_ngcontent-ng-c2599823968] {
  background: rgba(240, 253, 250, 0.95);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border: 1.5px solid #99F6E4;
  border-radius: 16px;
  padding: 16px 20px;
  margin-bottom: 28px;
  box-shadow: 0 10px 25px -5px rgba(15, 118, 110, 0.12);
  transition: all 0.3s ease;
}
.alert-banner-header[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}
.alert-icon-box[_ngcontent-ng-c2599823968] {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: #0F766E;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(15, 118, 110, 0.25);
}
.alert-icon-box[_ngcontent-ng-c2599823968]   .icon[_ngcontent-ng-c2599823968] {
  width: 20px;
  height: 20px;
}
.alert-main-text[_ngcontent-ng-c2599823968] {
  flex: 1;
}
.alert-title-row[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 4px;
}
.alert-title[_ngcontent-ng-c2599823968] {
  font-size: 15px;
  font-weight: 800;
  color: #0F766E;
}
.alert-badge[_ngcontent-ng-c2599823968] {
  background: rgba(15, 118, 110, 0.12);
  color: #0F766E;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.alert-timestamp[_ngcontent-ng-c2599823968] {
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
}
.alert-summary[_ngcontent-ng-c2599823968] {
  margin: 0;
  font-size: 13.5px;
  color: #134e4a;
  line-height: 1.45;
}
.alert-actions[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.btn-toggle-details[_ngcontent-ng-c2599823968] {
  background: white;
  border: 1px solid #99F6E4;
  color: #0F766E;
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-toggle-details[_ngcontent-ng-c2599823968]:hover {
  background: #F0FDFA;
  border-color: #0F766E;
}
.btn-dismiss-alert[_ngcontent-ng-c2599823968] {
  background: transparent;
  border: none;
  font-size: 22px;
  line-height: 1;
  color: #0F766E;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.2s;
}
.btn-dismiss-alert[_ngcontent-ng-c2599823968]:hover {
  background: rgba(15, 118, 110, 0.1);
  color: #115E59;
}
.alert-messages-list[_ngcontent-ng-c2599823968] {
  margin: 14px 0 0 52px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(153, 246, 228, 0.6);
  border-radius: 10px;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.alert-messages-list[_ngcontent-ng-c2599823968]   li[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #0f766e;
  font-weight: 600;
}
.step-check[_ngcontent-ng-c2599823968] {
  color: #16A34A;
  font-weight: 800;
  font-size: 14px;
}
.fade-in-down[_ngcontent-ng-c2599823968] {
  animation: _ngcontent-ng-c2599823968_fadeInDown 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes _ngcontent-ng-c2599823968_fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.btn-premium[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background-color: white;
  border: 1.5px solid #0F766E;
  color: #0F766E;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(15, 118, 110, 0.08);
  transition: all 0.3s ease;
  font-family: inherit;
}
.btn-premium[_ngcontent-ng-c2599823968]:hover {
  background-color: #0F766E;
  color: white;
  box-shadow: 0 8px 16px rgba(15, 118, 110, 0.2);
  transform: translateY(-2px);
}
.btn-premium[_ngcontent-ng-c2599823968]   .icon[_ngcontent-ng-c2599823968] {
  width: 18px;
  height: 18px;
  transition: stroke 0.3s ease;
}
.stats-grid-3[_ngcontent-ng-c2599823968] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 32px;
}
.glass-card[_ngcontent-ng-c2599823968] {
  background: rgba(255, 255, 255, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  padding: 24px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(15, 118, 110, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.glass-card[_ngcontent-ng-c2599823968]:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.5);
}
.alert-border[_ngcontent-ng-c2599823968] {
  border: 1px solid rgba(239, 68, 68, 0.2);
}
.stat-header[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}
.stat-title[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  color: #64748b;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.icon-wrapper[_ngcontent-ng-c2599823968] {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-wrapper[_ngcontent-ng-c2599823968]   svg[_ngcontent-ng-c2599823968] {
  width: 20px;
  height: 20px;
}
.icon-green[_ngcontent-ng-c2599823968] {
  background: #F0FDFA;
  color: #0F766E;
}
.icon-orange[_ngcontent-ng-c2599823968] {
  background: #fff7ed;
  color: #f97316;
}
.icon-red[_ngcontent-ng-c2599823968] {
  background: #fef2f2;
  color: #ef4444;
}
.stat-value[_ngcontent-ng-c2599823968] {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -1.5px;
  margin: 0 0 8px 0;
  line-height: 1;
}
.text-forest[_ngcontent-ng-c2599823968] {
  color: #0F766E;
}
.text-orange[_ngcontent-ng-c2599823968] {
  color: #ea580c;
}
.text-red[_ngcontent-ng-c2599823968] {
  color: #dc2626;
}
.font-bold[_ngcontent-ng-c2599823968] {
  font-weight: 700;
}
.text-dark[_ngcontent-ng-c2599823968] {
  color: #1f2937;
}
.stat-trend[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  font-weight: 600;
}
.stat-trend.positive[_ngcontent-ng-c2599823968] {
  color: #0F766E;
}
.stat-trend.negative[_ngcontent-ng-c2599823968] {
  color: #dc2626;
}
.main-content-grid[_ngcontent-ng-c2599823968] {
  display: grid;
  grid-template-columns: 1.2fr 2fr;
  gap: 24px;
}
.card-header[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.card-header[_ngcontent-ng-c2599823968]   h2[_ngcontent-ng-c2599823968] {
  font-size: 18px;
  color: #0B191E;
  font-weight: 700;
  margin: 0;
}
.badge[_ngcontent-ng-c2599823968] {
  background: #f1f5f9;
  color: #475569;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}
.glow-badge[_ngcontent-ng-c2599823968] {
  background: #F0FDFA;
  color: #0F766E;
  border: 1px solid #CCFBF1;
}
.text-link[_ngcontent-ng-c2599823968] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #0F766E;
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 8px;
  background: rgba(15, 118, 110, 0.08);
  border: 1px solid rgba(15, 118, 110, 0.2);
  transition: all 0.2s ease;
  cursor: pointer;
}
.text-link[_ngcontent-ng-c2599823968]:hover {
  color: #ffffff;
  background: #0F766E;
  border-color: #0F766E;
  transform: translateY(-1px);
}
.table-card-footer[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 4px 4px 4px;
  border-top: 1px solid #f1f5f9;
  margin-top: 12px;
}
.footer-count-text[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}
.breakdown-container[_ngcontent-ng-c2599823968] {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.breakdown-info[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
}
.breakdown-label[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  font-weight: 600;
  color: #64748b;
}
.breakdown-count[_ngcontent-ng-c2599823968] {
  font-size: 14px;
  font-weight: 700;
  color: #1f2937;
}
.progress-bar-bg[_ngcontent-ng-c2599823968] {
  width: 100%;
  height: 6px;
  background-color: #f1f5f9;
  border-radius: 10px;
  overflow: hidden;
}
.progress-bar-fill[_ngcontent-ng-c2599823968] {
  height: 100%;
  border-radius: 10px;
}
.bg-teal[_ngcontent-ng-c2599823968] {
  background-color: #0F766E;
}
.bg-yellow[_ngcontent-ng-c2599823968] {
  background-color: #f59e0b;
}
.bg-red[_ngcontent-ng-c2599823968] {
  background-color: #ef4444;
}
.table-container[_ngcontent-ng-c2599823968] {
  overflow-x: auto;
}
.sophisticated-table[_ngcontent-ng-c2599823968] {
  width: 100%;
  border-collapse: collapse;
}
.sophisticated-table[_ngcontent-ng-c2599823968]   th[_ngcontent-ng-c2599823968] {
  text-align: left;
  padding: 12px 16px;
  color: #5f6b7a;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  border-bottom: 1px solid #e2e8f0;
  letter-spacing: 0.5px;
  text-align: center;
}
.sophisticated-table[_ngcontent-ng-c2599823968]   td[_ngcontent-ng-c2599823968] {
  padding: 16px;
  border-bottom: 1px solid #f1f5f9;
  vertical-align: middle;
  font-size: 14px;
}
.sophisticated-table[_ngcontent-ng-c2599823968]   tbody[_ngcontent-ng-c2599823968]   tr[_ngcontent-ng-c2599823968] {
  transition: background-color 0.2s ease;
}
.sophisticated-table[_ngcontent-ng-c2599823968]   tbody[_ngcontent-ng-c2599823968]   tr[_ngcontent-ng-c2599823968]:hover {
  background-color: rgba(248, 250, 252, 0.8);
}
.user-cell[_ngcontent-ng-c2599823968] {
  font-weight: 600;
  color: #1f2937;
}
.sub-text[_ngcontent-ng-c2599823968] {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 4px;
}
.status-badge[_ngcontent-ng-c2599823968] {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: inline-block;
}
.status-badge.rejected[_ngcontent-ng-c2599823968], 
.status-badge.text-red-600[_ngcontent-ng-c2599823968] {
  color: #DC2626 !important;
  background-color: #FEE2E2 !important;
  border: 1px solid rgba(220, 38, 38, 0.25) !important;
}
.status-badge.cancelled[_ngcontent-ng-c2599823968], 
.status-badge.canceled[_ngcontent-ng-c2599823968], 
.status-badge.text-gray-500[_ngcontent-ng-c2599823968] {
  color: #6B7280 !important;
  background-color: #F3F4F6 !important;
  border: 1px solid rgba(107, 114, 128, 0.25) !important;
}
.status-badge.confirmed[_ngcontent-ng-c2599823968], 
.status-badge.text-blue-600[_ngcontent-ng-c2599823968] {
  color: #2563EB !important;
  background-color: #DBEAFE !important;
  border: 1px solid rgba(37, 99, 235, 0.25) !important;
}
.status-badge.completed[_ngcontent-ng-c2599823968], 
.status-badge.text-green-600[_ngcontent-ng-c2599823968] {
  color: #16A34A !important;
  background-color: #DCFCE7 !important;
  border: 1px solid rgba(22, 163, 74, 0.25) !important;
}
.status-badge.pending[_ngcontent-ng-c2599823968], 
.status-badge.text-amber-600[_ngcontent-ng-c2599823968] {
  color: #D97706 !important;
  background-color: #FEF3C7 !important;
  border: 1px solid rgba(217, 119, 6, 0.25) !important;
}
.status-badge.reschedule-pending[_ngcontent-ng-c2599823968], 
.status-badge.reschedule_pending[_ngcontent-ng-c2599823968], 
.status-badge.reschedule-request[_ngcontent-ng-c2599823968], 
.status-badge.reschedule_request[_ngcontent-ng-c2599823968], 
.status-badge.text-teal-600[_ngcontent-ng-c2599823968], 
.status-badge.text-teal-700[_ngcontent-ng-c2599823968] {
  color: #0F766E !important;
  background-color: #CCFBF1 !important;
  border: 1px solid rgba(15, 118, 110, 0.25) !important;
}
.status-badge.no-show[_ngcontent-ng-c2599823968], 
.status-badge.no_show[_ngcontent-ng-c2599823968], 
.status-badge.text-violet-600[_ngcontent-ng-c2599823968] {
  color: #7C3AED !important;
  background-color: #EDE9FE !important;
  border: 1px solid rgba(124, 58, 237, 0.25) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.rejected[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.rejected[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-red-600[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-red-600[_ngcontent-ng-c2599823968] {
  color: #F87171 !important;
  background-color: rgba(220, 38, 38, 0.15) !important;
  border-color: rgba(220, 38, 38, 0.3) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.cancelled[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.cancelled[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.canceled[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.canceled[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-gray-500[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-gray-500[_ngcontent-ng-c2599823968] {
  color: #9CA3AF !important;
  background-color: rgba(107, 114, 128, 0.15) !important;
  border-color: rgba(107, 114, 128, 0.3) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.confirmed[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.confirmed[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-blue-600[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-blue-600[_ngcontent-ng-c2599823968] {
  color: #60A5FA !important;
  background-color: rgba(37, 99, 235, 0.15) !important;
  border-color: rgba(37, 99, 235, 0.3) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.completed[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.completed[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-green-600[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-green-600[_ngcontent-ng-c2599823968] {
  color: #4ADE80 !important;
  background-color: rgba(22, 163, 74, 0.15) !important;
  border-color: rgba(22, 163, 74, 0.3) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.pending[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.pending[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-amber-600[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-amber-600[_ngcontent-ng-c2599823968] {
  color: #FBBF24 !important;
  background-color: rgba(217, 119, 6, 0.15) !important;
  border-color: rgba(217, 119, 6, 0.3) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.reschedule-pending[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.reschedule-pending[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.reschedule_pending[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.reschedule_pending[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.reschedule-request[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.reschedule-request[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.reschedule_request[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.reschedule_request[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-teal-600[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-teal-600[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-teal-700[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-teal-700[_ngcontent-ng-c2599823968] {
  color: #2DD4BF !important;
  background-color: rgba(15, 118, 110, 0.15) !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c2599823968]   .status-badge.no-show[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.no-show[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.no_show[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.no_show[_ngcontent-ng-c2599823968], 
.dark[_nghost-ng-c2599823968]   .status-badge.text-violet-600[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .status-badge.text-violet-600[_ngcontent-ng-c2599823968] {
  color: #A78BFA !important;
  background-color: rgba(124, 58, 237, 0.15) !important;
  border-color: rgba(124, 58, 237, 0.3) !important;
}
.stat-clickable[_ngcontent-ng-c2599823968] {
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}
.stat-clickable[_ngcontent-ng-c2599823968]:hover {
  transform: translateY(-4px);
  border-color: rgba(45, 212, 191, 0.4);
  box-shadow: 0 16px 32px -10px rgba(15, 118, 110, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.5);
}
.stat-clickable[_ngcontent-ng-c2599823968]:active {
  transform: translateY(-1px);
}
.card-selected[_ngcontent-ng-c2599823968] {
  border-color: #0F766E !important;
  background:
    linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.95),
      rgba(240, 253, 250, 0.95)) !important;
  box-shadow: 0 15px 30px -10px rgba(15, 118, 110, 0.15), 0 0 0 2px #0F766E !important;
}
.stat-action-hint[_ngcontent-ng-c2599823968] {
  font-size: 11px;
  color: #64748b;
  margin-top: 8px;
  opacity: 0;
  transform: translateY(4px);
  transition: all 0.2s ease;
  font-weight: 500;
  display: block;
}
.stat-clickable[_ngcontent-ng-c2599823968]:hover   .stat-action-hint[_ngcontent-ng-c2599823968] {
  opacity: 0.8;
  transform: translateY(0);
}
.breakdown-layout[_ngcontent-ng-c2599823968] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  margin-top: 16px;
  width: 100%;
}
.breakdown-container[_ngcontent-ng-c2599823968] {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.breakdown-row[_ngcontent-ng-c2599823968] {
  background: rgba(248, 250, 252, 0.6);
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 14px;
  padding: 12px 16px;
  transition: all 0.25s ease;
  width: 100%;
}
.breakdown-row[_ngcontent-ng-c2599823968]:hover {
  background: rgba(248, 250, 252, 1);
  border-color: rgba(15, 118, 110, 0.15);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(15, 118, 110, 0.03);
}
.breakdown-label-wrapper[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.breakdown-dot[_ngcontent-ng-c2599823968] {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}
.breakdown-dot.bg-teal[_ngcontent-ng-c2599823968] {
  background-color: #0F766E;
  box-shadow: 0 0 8px rgba(15, 118, 110, 0.4);
}
.breakdown-dot.bg-yellow[_ngcontent-ng-c2599823968] {
  background-color: #f59e0b;
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.4);
}
.breakdown-dot.bg-red[_ngcontent-ng-c2599823968] {
  background-color: #ef4444;
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.4);
}
.breakdown-stats[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  font-weight: 700;
  color: #0B191E;
}
.breakdown-percentage[_ngcontent-ng-c2599823968] {
  color: #64748b;
  font-weight: 500;
  margin-left: 4px;
  font-size: 12px;
}
.chart-wrapper[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}
.donut-chart-svg[_ngcontent-ng-c2599823968] {
  filter: drop-shadow(0 8px 16px rgba(15, 118, 110, 0.06));
}
.donut-segment[_ngcontent-ng-c2599823968] {
  transition: stroke-width 0.3s ease, filter 0.3s ease;
}
.donut-segment[_ngcontent-ng-c2599823968]:hover {
  stroke-width: 12px;
  filter: drop-shadow(0 0 6px rgba(45, 212, 191, 0.4));
  cursor: pointer;
}
.donut-number[_ngcontent-ng-c2599823968] {
  font-size: 18px;
  font-weight: 800;
  fill: #0B191E;
  font-family: inherit;
}
.donut-label[_ngcontent-ng-c2599823968] {
  font-size: 8px;
  font-weight: 700;
  fill: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.card-header.border-none[_ngcontent-ng-c2599823968] {
  margin-bottom: 12px;
}
.card-subtitle[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  color: #64748b;
  margin-top: 4px;
  font-weight: 500;
}
.table-toolbar[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.filter-tabs[_ngcontent-ng-c2599823968] {
  display: flex;
  background-color: #f1f5f9;
  padding: 4px;
  border-radius: 12px;
  gap: 2px;
}
.tab-btn[_ngcontent-ng-c2599823968] {
  border: none;
  background: transparent;
  padding: 8px 16px;
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}
.tab-btn[_ngcontent-ng-c2599823968]:hover {
  color: #0F766E;
}
.tab-btn.active[_ngcontent-ng-c2599823968] {
  background-color: white;
  color: #0F766E;
  box-shadow: 0 2px 6px rgba(15, 118, 110, 0.08);
}
.search-box[_ngcontent-ng-c2599823968] {
  position: relative;
  display: flex;
  align-items: center;
  flex: 1;
  max-width: 320px;
  min-width: 220px;
}
.search-icon[_ngcontent-ng-c2599823968] {
  position: absolute;
  left: 12px;
  width: 18px;
  height: 18px;
  color: #94a3b8;
  pointer-events: none;
}
.search-box[_ngcontent-ng-c2599823968]   input[_ngcontent-ng-c2599823968] {
  width: 100%;
  padding: 10px 36px 10px 38px;
  font-size: 13px;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  background-color: white;
  outline: none;
  transition: all 0.2s ease;
  font-family: inherit;
}
.search-box[_ngcontent-ng-c2599823968]   input[_ngcontent-ng-c2599823968]:focus {
  border-color: #0F766E;
  box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.1);
}
.clear-search[_ngcontent-ng-c2599823968] {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  font-size: 18px;
  color: #94a3b8;
  cursor: pointer;
  line-height: 1;
}
.clear-search[_ngcontent-ng-c2599823968]:hover {
  color: #64748b;
}
.interactive-row[_ngcontent-ng-c2599823968] {
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.1s ease;
}
.interactive-row[_ngcontent-ng-c2599823968]:hover {
  background-color: rgba(15, 118, 110, 0.04) !important;
}
.interactive-row[_ngcontent-ng-c2599823968]:active {
  transform: scale(0.995);
}
.no-results-cell[_ngcontent-ng-c2599823968] {
  text-align: center;
  padding: 48px !important;
}
.no-results-content[_ngcontent-ng-c2599823968] {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #94a3b8;
  gap: 12px;
}
.no-results-content[_ngcontent-ng-c2599823968]   svg[_ngcontent-ng-c2599823968] {
  width: 48px;
  height: 48px;
  stroke: #cbd5e1;
}
.no-results-content[_ngcontent-ng-c2599823968]   p[_ngcontent-ng-c2599823968] {
  font-size: 14px;
  font-weight: 500;
  margin: 0;
}
.btn-premium[_ngcontent-ng-c2599823968]:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
.spinner[_ngcontent-ng-c2599823968] {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(15, 118, 110, 0.2);
  border-radius: 50%;
  border-top-color: currentColor;
  animation: _ngcontent-ng-c2599823968_spin 0.8s linear infinite;
  margin-right: 6px;
}
@keyframes _ngcontent-ng-c2599823968_spin {
  to {
    transform: rotate(360deg);
  }
}
.modal-backdrop[_ngcontent-ng-c2599823968] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(11, 25, 30, 0.4);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: _ngcontent-ng-c2599823968_fadeIn 0.25s ease-out;
}
.modal-card[_ngcontent-ng-c2599823968] {
  background: rgba(255, 255, 255, 0.95);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 25px 50px -12px rgba(15, 118, 110, 0.25);
  width: 90%;
  max-width: 500px;
  border-radius: 24px;
  overflow: hidden;
  animation: _ngcontent-ng-c2599823968_scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.modal-header[_ngcontent-ng-c2599823968] {
  padding: 24px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  background:
    linear-gradient(
      135deg,
      rgba(204, 251, 241, 0.3),
      rgba(240, 253, 250, 0.3));
}
.modal-badge-id[_ngcontent-ng-c2599823968] {
  font-size: 11px;
  font-weight: 800;
  color: #0F766E;
  background: #CCFBF1;
  padding: 4px 8px;
  border-radius: 6px;
  display: inline-block;
  margin-bottom: 8px;
}
.modal-header[_ngcontent-ng-c2599823968]   h3[_ngcontent-ng-c2599823968] {
  margin: 0;
  font-size: 20px;
  color: #0B191E;
  font-weight: 700;
}
.btn-close[_ngcontent-ng-c2599823968] {
  background: transparent;
  border: none;
  font-size: 28px;
  color: #94a3b8;
  cursor: pointer;
  transition: color 0.2s ease;
  line-height: 0.8;
}
.btn-close[_ngcontent-ng-c2599823968]:hover {
  color: #64748b;
}
.modal-body[_ngcontent-ng-c2599823968] {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.detail-row[_ngcontent-ng-c2599823968] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}
.detail-label[_ngcontent-ng-c2599823968] {
  font-size: 11px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.detail-val[_ngcontent-ng-c2599823968] {
  font-size: 14px;
  color: #1f2937;
}
.topic-highlight[_ngcontent-ng-c2599823968] {
  font-weight: 600;
  color: #0F766E;
  text-align: right;
  max-width: 70%;
}
.detail-notes[_ngcontent-ng-c2599823968] {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
}
.notes-text[_ngcontent-ng-c2599823968] {
  font-size: 13px;
  color: #475569;
  line-height: 1.6;
  background: #f8fafc;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  margin: 0;
}
.modal-footer[_ngcontent-ng-c2599823968] {
  padding: 16px 24px;
  border-top: 1px solid rgba(226, 232, 240, 0.8);
  display: flex;
  justify-content: flex-end;
}
.btn-secondary[_ngcontent-ng-c2599823968] {
  padding: 10px 18px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #475569;
  font-weight: 700;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
}
.btn-secondary[_ngcontent-ng-c2599823968]:hover {
  background: #e2e8f0;
  color: #1f2937;
}
@keyframes _ngcontent-ng-c2599823968_fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes _ngcontent-ng-c2599823968_scaleUp {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
.toast-container[_ngcontent-ng-c2599823968] {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 2000;
  transform: translateY(150%);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.toast-container.show[_ngcontent-ng-c2599823968] {
  transform: translateY(0);
}
.toast-card[_ngcontent-ng-c2599823968] {
  background: rgba(15, 118, 110, 0.96);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(45, 212, 191, 0.25);
  box-shadow: 0 12px 36px rgba(15, 118, 110, 0.35);
  color: white;
  padding: 16px 20px;
  border-radius: 16px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  max-width: 420px;
  min-width: 320px;
}
.toast-icon[_ngcontent-ng-c2599823968] {
  width: 34px;
  height: 34px;
  background: rgba(255, 255, 255, 0.18);
  color: #2DD4BF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}
.toast-icon[_ngcontent-ng-c2599823968]   svg[_ngcontent-ng-c2599823968] {
  width: 18px;
  height: 18px;
}
.toast-content[_ngcontent-ng-c2599823968] {
  flex: 1;
}
.toast-header-row[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.toast-content[_ngcontent-ng-c2599823968]   h4[_ngcontent-ng-c2599823968] {
  margin: 0;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}
.toast-count-pill[_ngcontent-ng-c2599823968] {
  background: rgba(255, 255, 255, 0.2);
  color: #CCFBF1;
  font-size: 10px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 10px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}
.toast-summary[_ngcontent-ng-c2599823968] {
  margin: 0 0 6px 0;
  font-size: 13px;
  color: #CCFBF1;
  font-weight: 500;
  line-height: 1.4;
}
.toast-sub-messages[_ngcontent-ng-c2599823968] {
  list-style: none;
  margin: 8px 0 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.toast-sub-messages[_ngcontent-ng-c2599823968]   li[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #F0FDFA;
  font-weight: 500;
}
.dot-success[_ngcontent-ng-c2599823968] {
  width: 6px;
  height: 6px;
  background-color: #34D399;
  border-radius: 50%;
  flex-shrink: 0;
}
.toast-close-btn[_ngcontent-ng-c2599823968] {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 6px;
  align-self: flex-start;
  transition: color 0.2s;
}
.toast-close-btn[_ngcontent-ng-c2599823968]:hover {
  color: white;
}
@media (max-width: 1024px) {
  .main-content-grid[_ngcontent-ng-c2599823968] {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .dashboard-wrapper[_ngcontent-ng-c2599823968] {
    padding: 24px 32px;
  }
  .stats-grid-3[_ngcontent-ng-c2599823968] {
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c2599823968] {
    padding: 20px 16px;
  }
  .stats-grid-3[_ngcontent-ng-c2599823968] {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .dashboard-header[_ngcontent-ng-c2599823968] {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .header-actions[_ngcontent-ng-c2599823968] {
    width: 100%;
  }
  .btn-premium[_ngcontent-ng-c2599823968] {
    width: 100%;
    justify-content: center;
  }
  .table-toolbar[_ngcontent-ng-c2599823968] {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  .search-box[_ngcontent-ng-c2599823968] {
    max-width: none;
  }
  .filter-tabs[_ngcontent-ng-c2599823968] {
    overflow-x: auto;
    white-space: nowrap;
    padding: 4px;
    width: 100%;
  }
  .tab-btn[_ngcontent-ng-c2599823968] {
    flex: 1;
    text-align: center;
    padding: 8px 10px;
  }
  .modal-card[_ngcontent-ng-c2599823968] {
    width: 95%;
    border-radius: 20px;
  }
  .modal-header[_ngcontent-ng-c2599823968], 
   .modal-body[_ngcontent-ng-c2599823968] {
    padding: 20px;
  }
}
.theme-toggle-nav-btn[_ngcontent-ng-c2599823968] {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 16px;
  background-color: transparent;
  color: #9ca3af;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  margin-bottom: 12px;
  box-sizing: border-box;
}
.theme-toggle-nav-btn[_ngcontent-ng-c2599823968]:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: white;
  border-color: rgba(255, 255, 255, 0.15);
}
.toggle-icon[_ngcontent-ng-c2599823968] {
  width: 20px;
  height: 20px;
}
.dark[_nghost-ng-c2599823968]   .admin-layout[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .admin-layout[_ngcontent-ng-c2599823968] {
  background:
    radial-gradient(
      circle at top right,
      #0a2d36 0%,
      #031317 50%,
      #020a0d 100%);
}
.dark[_nghost-ng-c2599823968]   .main-content[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .main-content[_ngcontent-ng-c2599823968] {
  background-color: transparent;
}
.dark[_nghost-ng-c2599823968]   .ambient-glow[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .ambient-glow[_ngcontent-ng-c2599823968] {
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
.dark[_nghost-ng-c2599823968]   .dashboard-modern-bg[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .dashboard-modern-bg[_ngcontent-ng-c2599823968] {
  background-image: radial-gradient(rgba(45, 212, 191, 0.12) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
}
.dark[_nghost-ng-c2599823968]   .page-title[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .page-title[_ngcontent-ng-c2599823968] {
  background:
    linear-gradient(
      135deg,
      #ffffff 40%,
      #a5f3fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}
.dark[_nghost-ng-c2599823968]   .page-subtitle[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .page-subtitle[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .card-header[_ngcontent-ng-c2599823968]   h2[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .card-header[_ngcontent-ng-c2599823968]   h2[_ngcontent-ng-c2599823968] {
  background:
    linear-gradient(
      135deg,
      #ffffff 70%,
      #99f6e4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}
.dark[_nghost-ng-c2599823968]   .card-subtitle[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .card-subtitle[_ngcontent-ng-c2599823968] {
  color: #64748b;
}
.dark[_nghost-ng-c2599823968]   .glass-card[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .glass-card[_ngcontent-ng-c2599823968] {
  background: rgba(9, 29, 36, 0.65);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(45, 212, 191, 0.15);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c2599823968]   .glass-card[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .glass-card[_ngcontent-ng-c2599823968]:hover {
  border-color: rgba(45, 212, 191, 0.35);
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c2599823968]   .alert-border[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .alert-border[_ngcontent-ng-c2599823968] {
  border: 1px solid rgba(239, 68, 68, 0.3);
}
.dark[_nghost-ng-c2599823968]   .alert-border[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .alert-border[_ngcontent-ng-c2599823968]:hover {
  border-color: rgba(239, 68, 68, 0.5);
  box-shadow: 0 20px 40px -15px rgba(239, 68, 68, 0.15);
}
.dark[_nghost-ng-c2599823968]   .stat-title[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .stat-title[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .stat-action-hint[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .stat-action-hint[_ngcontent-ng-c2599823968] {
  color: #64748b;
}
.dark[_nghost-ng-c2599823968]   .stat-value.text-forest[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .stat-value.text-forest[_ngcontent-ng-c2599823968] {
  color: #2dd4bf;
  text-shadow: 0 0 16px rgba(45, 212, 191, 0.35);
}
.dark[_nghost-ng-c2599823968]   .stat-value.text-orange[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .stat-value.text-orange[_ngcontent-ng-c2599823968] {
  color: #ff9d43;
  text-shadow: 0 0 16px rgba(249, 115, 22, 0.3);
}
.dark[_nghost-ng-c2599823968]   .stat-value.text-red[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .stat-value.text-red[_ngcontent-ng-c2599823968] {
  color: #f87171;
  text-shadow: 0 0 16px rgba(239, 68, 68, 0.3);
}
.dark[_nghost-ng-c2599823968]   .icon-green[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .icon-green[_ngcontent-ng-c2599823968] {
  background: rgba(45, 212, 191, 0.1);
  color: #2dd4bf;
  box-shadow: 0 0 10px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2599823968]   .icon-orange[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .icon-orange[_ngcontent-ng-c2599823968] {
  background: rgba(249, 115, 22, 0.1);
  color: #ff9d43;
  box-shadow: 0 0 10px rgba(249, 115, 22, 0.15);
}
.dark[_nghost-ng-c2599823968]   .icon-red[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .icon-red[_ngcontent-ng-c2599823968] {
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
  box-shadow: 0 0 10px rgba(239, 68, 68, 0.15);
}
.dark[_nghost-ng-c2599823968]   .card-selected[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .card-selected[_ngcontent-ng-c2599823968] {
  border-color: #2dd4bf !important;
  background:
    linear-gradient(
      135deg,
      rgba(9, 29, 36, 0.95),
      rgba(7, 39, 44, 0.95)) !important;
  box-shadow: 0 15px 30px -10px rgba(0, 0, 0, 0.4), 0 0 0 2px #2dd4bf !important;
}
.dark[_nghost-ng-c2599823968]   .sophisticated-table[_ngcontent-ng-c2599823968]   th[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .sophisticated-table[_ngcontent-ng-c2599823968]   th[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2599823968]   .sophisticated-table[_ngcontent-ng-c2599823968]   td[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .sophisticated-table[_ngcontent-ng-c2599823968]   td[_ngcontent-ng-c2599823968] {
  color: #cbd5e1;
  border-bottom: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2599823968]   .sophisticated-table[_ngcontent-ng-c2599823968]   tbody[_ngcontent-ng-c2599823968]   tr[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .sophisticated-table[_ngcontent-ng-c2599823968]   tbody[_ngcontent-ng-c2599823968]   tr[_ngcontent-ng-c2599823968]:hover {
  background-color: rgba(45, 212, 191, 0.04);
}
.dark[_nghost-ng-c2599823968]   .user-cell[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .user-cell[_ngcontent-ng-c2599823968] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .sub-text[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .sub-text[_ngcontent-ng-c2599823968] {
  color: #64748b;
}
.dark[_nghost-ng-c2599823968]   .font-bold.text-dark[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .font-bold.text-dark[_ngcontent-ng-c2599823968] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .interactive-row[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .interactive-row[_ngcontent-ng-c2599823968]:hover {
  background-color: rgba(45, 212, 191, 0.05) !important;
}
.dark[_nghost-ng-c2599823968]   .filter-tabs[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .filter-tabs[_ngcontent-ng-c2599823968] {
  background-color: #051419;
  border: 1px solid rgba(45, 212, 191, 0.06);
}
.dark[_nghost-ng-c2599823968]   .tab-btn[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .tab-btn[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .tab-btn[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .tab-btn[_ngcontent-ng-c2599823968]:hover {
  color: #2dd4bf;
}
.dark[_nghost-ng-c2599823968]   .tab-btn.active[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .tab-btn.active[_ngcontent-ng-c2599823968] {
  background-color: #091d24;
  color: #2dd4bf;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}
.dark[_nghost-ng-c2599823968]   .search-box[_ngcontent-ng-c2599823968]   input[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .search-box[_ngcontent-ng-c2599823968]   input[_ngcontent-ng-c2599823968] {
  background-color: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .search-box[_ngcontent-ng-c2599823968]   input[_ngcontent-ng-c2599823968]:focus, .dark   [_nghost-ng-c2599823968]   .search-box[_ngcontent-ng-c2599823968]   input[_ngcontent-ng-c2599823968]:focus {
  border-color: #2dd4bf;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2599823968]   .clear-search[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .clear-search[_ngcontent-ng-c2599823968] {
  color: #64748b;
}
.dark[_nghost-ng-c2599823968]   .clear-search[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .clear-search[_ngcontent-ng-c2599823968]:hover {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2599823968]   .text-link[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .text-link[_ngcontent-ng-c2599823968] {
  color: #2dd4bf;
  background: rgba(45, 212, 191, 0.1);
  border-color: rgba(45, 212, 191, 0.25);
}
.dark[_nghost-ng-c2599823968]   .text-link[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .text-link[_ngcontent-ng-c2599823968]:hover {
  color: #042f2e;
  background: #2dd4bf;
  border-color: #2dd4bf;
}
.dark[_nghost-ng-c2599823968]   .table-card-footer[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .table-card-footer[_ngcontent-ng-c2599823968] {
  border-top-color: rgba(45, 212, 191, 0.12);
}
.dark[_nghost-ng-c2599823968]   .footer-count-text[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .footer-count-text[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .breakdown-row[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .breakdown-row[_ngcontent-ng-c2599823968] {
  background: rgba(9, 29, 36, 0.4);
  border: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2599823968]   .breakdown-row[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .breakdown-row[_ngcontent-ng-c2599823968]:hover {
  background: rgba(9, 29, 36, 0.7);
  border-color: rgba(45, 212, 191, 0.2);
}
.dark[_nghost-ng-c2599823968]   .breakdown-label[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .breakdown-label[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .breakdown-count[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .breakdown-count[_ngcontent-ng-c2599823968] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .breakdown-stats[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .breakdown-stats[_ngcontent-ng-c2599823968] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .breakdown-percentage[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .breakdown-percentage[_ngcontent-ng-c2599823968] {
  color: #64748b;
}
.dark[_nghost-ng-c2599823968]   .progress-bar-bg[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .progress-bar-bg[_ngcontent-ng-c2599823968] {
  background-color: #051419;
}
.dark[_nghost-ng-c2599823968]   .donut-number[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .donut-number[_ngcontent-ng-c2599823968] {
  fill: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .donut-label[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .donut-label[_ngcontent-ng-c2599823968] {
  fill: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .donut-chart-svg[_ngcontent-ng-c2599823968]   circle[stroke="#e2e8f0"][_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .donut-chart-svg[_ngcontent-ng-c2599823968]   circle[stroke="#e2e8f0"][_ngcontent-ng-c2599823968] {
  stroke: #051419;
}
.dark[_nghost-ng-c2599823968]   .btn-premium[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .btn-premium[_ngcontent-ng-c2599823968] {
  background-color: #091d24;
  border-color: #2dd4bf;
  color: #2dd4bf;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}
.dark[_nghost-ng-c2599823968]   .btn-premium[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .btn-premium[_ngcontent-ng-c2599823968]:hover {
  background-color: #2dd4bf;
  color: #020a0d;
  box-shadow: 0 8px 16px rgba(45, 212, 191, 0.25);
}
.dark[_nghost-ng-c2599823968]   .btn-premium[_ngcontent-ng-c2599823968]:disabled, .dark   [_nghost-ng-c2599823968]   .btn-premium[_ngcontent-ng-c2599823968]:disabled {
  border-color: #1e3e46;
  color: #475569;
}
.dark[_nghost-ng-c2599823968]   .modal-backdrop[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .modal-backdrop[_ngcontent-ng-c2599823968] {
  background-color: rgba(2, 10, 13, 0.7);
}
.dark[_nghost-ng-c2599823968]   .modal-card[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .modal-card[_ngcontent-ng-c2599823968] {
  background: rgba(9, 29, 36, 0.95);
  border: 1px solid rgba(45, 212, 191, 0.2);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
}
.dark[_nghost-ng-c2599823968]   .modal-header[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .modal-header[_ngcontent-ng-c2599823968] {
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
  background:
    linear-gradient(
      135deg,
      rgba(15, 118, 110, 0.15),
      rgba(9, 29, 36, 0.15));
}
.dark[_nghost-ng-c2599823968]   .modal-header[_ngcontent-ng-c2599823968]   h3[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .modal-header[_ngcontent-ng-c2599823968]   h3[_ngcontent-ng-c2599823968] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .btn-close[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .btn-close[_ngcontent-ng-c2599823968] {
  color: #64748b;
}
.dark[_nghost-ng-c2599823968]   .btn-close[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .btn-close[_ngcontent-ng-c2599823968]:hover {
  color: #cbd5e1;
}
.dark[_nghost-ng-c2599823968]   .detail-row[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .detail-row[_ngcontent-ng-c2599823968] {
  border-bottom: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c2599823968]   .detail-label[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .detail-label[_ngcontent-ng-c2599823968] {
  color: #94a3b8;
}
.dark[_nghost-ng-c2599823968]   .detail-val[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .detail-val[_ngcontent-ng-c2599823968] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .topic-highlight[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .topic-highlight[_ngcontent-ng-c2599823968] {
  color: #2dd4bf;
}
.dark[_nghost-ng-c2599823968]   .notes-text[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .notes-text[_ngcontent-ng-c2599823968] {
  background: #051419;
  border: 1px solid rgba(45, 212, 191, 0.1);
  color: #cbd5e1;
}
.dark[_nghost-ng-c2599823968]   .btn-secondary[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .btn-secondary[_ngcontent-ng-c2599823968] {
  background: #091d24;
  border: 1px solid #1e3e46;
  color: #cbd5e1;
}
.dark[_nghost-ng-c2599823968]   .btn-secondary[_ngcontent-ng-c2599823968]:hover, .dark   [_nghost-ng-c2599823968]   .btn-secondary[_ngcontent-ng-c2599823968]:hover {
  background: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c2599823968]   .toast-card[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .toast-card[_ngcontent-ng-c2599823968] {
  background: rgba(9, 29, 36, 0.95);
  border-color: rgba(45, 212, 191, 0.3);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}
.dark[_nghost-ng-c2599823968]   .toast-icon[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .toast-icon[_ngcontent-ng-c2599823968] {
  background: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c2599823968]   .system-alert-banner[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .system-alert-banner[_ngcontent-ng-c2599823968] {
  background: rgba(9, 29, 36, 0.95);
  border-color: rgba(45, 212, 191, 0.35);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
}
.dark[_nghost-ng-c2599823968]   .alert-title[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .alert-title[_ngcontent-ng-c2599823968] {
  color: #2DD4BF;
}
.dark[_nghost-ng-c2599823968]   .alert-badge[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .alert-badge[_ngcontent-ng-c2599823968] {
  background: rgba(45, 212, 191, 0.15);
  color: #5EEAD4;
}
.dark[_nghost-ng-c2599823968]   .alert-summary[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .alert-summary[_ngcontent-ng-c2599823968] {
  color: #CCFBF1;
}
.dark[_nghost-ng-c2599823968]   .btn-toggle-details[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .btn-toggle-details[_ngcontent-ng-c2599823968] {
  background: rgba(15, 23, 42, 0.85);
  border-color: rgba(45, 212, 191, 0.3);
  color: #2DD4BF;
}
.dark[_nghost-ng-c2599823968]   .btn-dismiss-alert[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .btn-dismiss-alert[_ngcontent-ng-c2599823968] {
  color: #2DD4BF;
}
.dark[_nghost-ng-c2599823968]   .alert-messages-list[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .alert-messages-list[_ngcontent-ng-c2599823968] {
  background: rgba(11, 25, 30, 0.95);
  border-color: rgba(45, 212, 191, 0.2);
}
.dark[_nghost-ng-c2599823968]   .alert-messages-list[_ngcontent-ng-c2599823968]   li[_ngcontent-ng-c2599823968], .dark   [_nghost-ng-c2599823968]   .alert-messages-list[_ngcontent-ng-c2599823968]   li[_ngcontent-ng-c2599823968] {
  color: #99F6E4;
}
/*# sourceMappingURL=/admin-dashboard.css.map */</style><style ng-app-id="ng">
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
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-admin-dashboard _nghost-ng-c2599823968="" ngh="1"><div _ngcontent-ng-c2599823968="" class="admin-layout"><app-sidebar _ngcontent-ng-c2599823968="" _nghost-ng-c578586610="" ngh="0"><aside _ngcontent-ng-c578586610="" class="sidebar"><div _ngcontent-ng-c578586610="" class="sidebar-header"><div _ngcontent-ng-c578586610="" class="brand-icon">AL</div><h2 _ngcontent-ng-c578586610="">ALCAS</h2><span _ngcontent-ng-c578586610="" class="role-badge">Admin</span></div><nav _ngcontent-ng-c578586610="" class="sidebar-nav"><a _ngcontent-ng-c578586610="" routerlink="/admin" routerlinkactive="active" class="nav-item active" href="/admin" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c578586610="">Overview</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/users" routerlinkactive="active" class="nav-item" href="/admin/users" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c578586610="">User Management</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/logs" routerlinkactive="active" class="nav-item" href="/admin/logs" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c578586610="">Consultation Logs</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/attendance" routerlinkactive="active" class="nav-item" href="/admin/attendance" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg><span _ngcontent-ng-c578586610="">Attendance Tracking</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/analytics" routerlinkactive="active" class="nav-item" href="/admin/analytics" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c578586610="">Analytics &amp; Reports</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/broadcasts" routerlinkactive="active" class="nav-item" href="/admin/broadcasts" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg><span _ngcontent-ng-c578586610="">Announcements</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/settings" routerlinkactive="active" class="nav-item" href="/admin/settings" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span _ngcontent-ng-c578586610="">System Settings</span></a><div _ngcontent-ng-c578586610="" class="notif-sidebar-container"><button _ngcontent-ng-c578586610="" title="Toggle Quick Drawer Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="notif-left"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c578586610="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c578586610="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c578586610="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c578586610="" class="sidebar-footer"><button _ngcontent-ng-c578586610="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c578586610="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c578586610="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="drawer-header"><div _ngcontent-ng-c578586610="" class="drawer-title-area"><div _ngcontent-ng-c578586610="" class="title-with-badge"><h3 _ngcontent-ng-c578586610="">Notifications</h3><!--container--></div><p _ngcontent-ng-c578586610="" class="drawer-subtitle">System alerts, user signups, and consultation activities</p></div><div _ngcontent-ng-c578586610="" class="drawer-header-actions"><div _ngcontent-ng-c578586610="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c578586610="" class="switch-label">On</span><div _ngcontent-ng-c578586610="" class="toggle-pill on"><span _ngcontent-ng-c578586610="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c578586610="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><!--container--><div _ngcontent-ng-c578586610="" class="drawer-body"><!--container--><div _ngcontent-ng-c578586610="" class="drawer-empty-state"><div _ngcontent-ng-c578586610="" class="empty-icon-wrap"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c578586610="">All Caught Up!</h4><p _ngcontent-ng-c578586610="">You have no pending admin notifications at the moment.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div></app-sidebar><main _ngcontent-ng-c2599823968="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c2599823968="" class="ambient-glow"></div><div _ngcontent-ng-c2599823968="" class="dashboard-wrapper"><div _ngcontent-ng-c2599823968="" class="dashboard-header"><div _ngcontent-ng-c2599823968=""><h1 _ngcontent-ng-c2599823968="" class="page-title">Admin Overview</h1><p _ngcontent-ng-c2599823968="" class="page-subtitle">Welcome back. Here is your operational snapshot for today.</p></div><div _ngcontent-ng-c2599823968="" class="header-actions"><button _ngcontent-ng-c2599823968="" class="btn-premium" jsaction="click:;"><svg _ngcontent-ng-c2599823968="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon"><path _ngcontent-ng-c2599823968="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> Export Daily Summary <!--ng-container--><!--container--><!--container--></button></div></div><div _ngcontent-ng-c2599823968="" class="stats-grid-3"><div _ngcontent-ng-c2599823968="" class="glass-card stat-clickable card-selected" jsaction="click:;"><div _ngcontent-ng-c2599823968="" class="stat-header"><div _ngcontent-ng-c2599823968="" class="stat-title">Consultations Today</div><div _ngcontent-ng-c2599823968="" class="icon-wrapper icon-green"><svg _ngcontent-ng-c2599823968="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2599823968="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div></div><div _ngcontent-ng-c2599823968="" class="stat-value text-forest">0</div><div _ngcontent-ng-c2599823968="" class="stat-trend positive">↑ 12% vs yesterday</div><div _ngcontent-ng-c2599823968="" class="stat-action-hint">Click to show all</div></div><div _ngcontent-ng-c2599823968="" class="glass-card stat-clickable" jsaction="click:;"><div _ngcontent-ng-c2599823968="" class="stat-header"><div _ngcontent-ng-c2599823968="" class="stat-title">Pending Approvals</div><div _ngcontent-ng-c2599823968="" class="icon-wrapper icon-orange"><svg _ngcontent-ng-c2599823968="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2599823968="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div></div><div _ngcontent-ng-c2599823968="" class="stat-value text-orange">0</div><div _ngcontent-ng-c2599823968="" class="stat-trend negative">Requires attention</div><div _ngcontent-ng-c2599823968="" class="stat-action-hint">Click to filter table</div></div><div _ngcontent-ng-c2599823968="" class="glass-card alert-border stat-clickable" jsaction="click:;"><div _ngcontent-ng-c2599823968="" class="stat-header"><div _ngcontent-ng-c2599823968="" class="stat-title">Weekly No-Shows</div><div _ngcontent-ng-c2599823968="" class="icon-wrapper icon-red"><svg _ngcontent-ng-c2599823968="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2599823968="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg></div></div><div _ngcontent-ng-c2599823968="" class="stat-value text-red">0</div><div _ngcontent-ng-c2599823968="" class="stat-trend negative">↓ 2 more than last week</div><div _ngcontent-ng-c2599823968="" class="stat-action-hint">Click to filter table</div></div></div><div _ngcontent-ng-c2599823968="" class="main-content-grid"><div _ngcontent-ng-c2599823968="" class="glass-card"><div _ngcontent-ng-c2599823968="" class="card-header"><h2 _ngcontent-ng-c2599823968="">Today's Breakdown</h2><span _ngcontent-ng-c2599823968="" class="badge glow-badge">Live</span></div><div _ngcontent-ng-c2599823968="" class="breakdown-layout"><div _ngcontent-ng-c2599823968="" class="chart-wrapper"><svg _ngcontent-ng-c2599823968="" width="120" height="120" viewBox="0 0 100 100" class="donut-chart-svg"><circle _ngcontent-ng-c2599823968="" cx="50" cy="50" r="40" fill="transparent" stroke="#e2e8f0" stroke-width="10"></circle><circle _ngcontent-ng-c2599823968="" cx="50" cy="50" r="40" fill="transparent" stroke="#0F766E" stroke-width="10" stroke-dasharray="150.72 100.48" stroke-dashoffset="0" transform="rotate(-90 50 50)" class="donut-segment segment-completed"></circle><circle _ngcontent-ng-c2599823968="" cx="50" cy="50" r="40" fill="transparent" stroke="#f59e0b" stroke-width="10" stroke-dasharray="87.92 163.28" stroke-dashoffset="-150.72" transform="rotate(-90 50 50)" class="donut-segment segment-pending"></circle><circle _ngcontent-ng-c2599823968="" cx="50" cy="50" r="40" fill="transparent" stroke="#ef4444" stroke-width="10" stroke-dasharray="12.56 238.64" stroke-dashoffset="-238.64" transform="rotate(-90 50 50)" class="donut-segment segment-noshow"></circle><text _ngcontent-ng-c2599823968="" x="50" y="47" text-anchor="middle" class="donut-number">0</text><text _ngcontent-ng-c2599823968="" x="50" y="62" text-anchor="middle" class="donut-label">Total</text></svg></div><div _ngcontent-ng-c2599823968="" class="breakdown-container"><div _ngcontent-ng-c2599823968="" class="breakdown-row"><div _ngcontent-ng-c2599823968="" class="breakdown-info"><div _ngcontent-ng-c2599823968="" class="breakdown-label-wrapper"><span _ngcontent-ng-c2599823968="" class="breakdown-dot bg-teal"></span><span _ngcontent-ng-c2599823968="" class="breakdown-label">Completed</span></div><span _ngcontent-ng-c2599823968="" class="breakdown-stats"> 0 <span _ngcontent-ng-c2599823968="" class="breakdown-percentage">(0%)</span></span></div><div _ngcontent-ng-c2599823968="" class="progress-bar-bg"><div _ngcontent-ng-c2599823968="" class="bg-teal progress-bar-fill" style="width: 0%;"></div></div></div><div _ngcontent-ng-c2599823968="" class="breakdown-row"><div _ngcontent-ng-c2599823968="" class="breakdown-info"><div _ngcontent-ng-c2599823968="" class="breakdown-label-wrapper"><span _ngcontent-ng-c2599823968="" class="breakdown-dot bg-yellow"></span><span _ngcontent-ng-c2599823968="" class="breakdown-label">Pending</span></div><span _ngcontent-ng-c2599823968="" class="breakdown-stats"> 0 <span _ngcontent-ng-c2599823968="" class="breakdown-percentage">(0%)</span></span></div><div _ngcontent-ng-c2599823968="" class="progress-bar-bg"><div _ngcontent-ng-c2599823968="" class="bg-yellow progress-bar-fill" style="width: 0%;"></div></div></div><div _ngcontent-ng-c2599823968="" class="breakdown-row"><div _ngcontent-ng-c2599823968="" class="breakdown-info"><div _ngcontent-ng-c2599823968="" class="breakdown-label-wrapper"><span _ngcontent-ng-c2599823968="" class="breakdown-dot bg-red"></span><span _ngcontent-ng-c2599823968="" class="breakdown-label">No-Shows</span></div><span _ngcontent-ng-c2599823968="" class="breakdown-stats"> 0 <span _ngcontent-ng-c2599823968="" class="breakdown-percentage">(0%)</span></span></div><div _ngcontent-ng-c2599823968="" class="progress-bar-bg"><div _ngcontent-ng-c2599823968="" class="bg-red progress-bar-fill" style="width: 0%;"></div></div></div><!--container--></div></div></div><div _ngcontent-ng-c2599823968="" class="glass-card"><div _ngcontent-ng-c2599823968="" class="card-header border-none"><div _ngcontent-ng-c2599823968=""><h2 _ngcontent-ng-c2599823968="">Recent Consultations</h2><p _ngcontent-ng-c2599823968="" class="card-subtitle">Showing latest consultations</p></div><a _ngcontent-ng-c2599823968="" routerlink="/admin/logs" href="/admin/logs" class="text-link" jsaction="click:;">View All →</a></div><div _ngcontent-ng-c2599823968="" class="table-toolbar"><div _ngcontent-ng-c2599823968="" class="filter-tabs"><button _ngcontent-ng-c2599823968="" class="tab-btn active" jsaction="click:;">All</button><button _ngcontent-ng-c2599823968="" class="tab-btn" jsaction="click:;">Completed</button><button _ngcontent-ng-c2599823968="" class="tab-btn" jsaction="click:;">Pending</button><button _ngcontent-ng-c2599823968="" class="tab-btn" jsaction="click:;">No-Show</button></div><div _ngcontent-ng-c2599823968="" class="search-box"><svg _ngcontent-ng-c2599823968="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="search-icon"><path _ngcontent-ng-c2599823968="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg><input _ngcontent-ng-c2599823968="" type="text" placeholder="Search student or lecturer..." value="" class="ng-untouched ng-pristine ng-valid" jsaction="input:;blur:;compositionstart:;compositionend:;"><!--container--></div></div><div _ngcontent-ng-c2599823968="" class="table-container"><table _ngcontent-ng-c2599823968="" class="sophisticated-table"><thead _ngcontent-ng-c2599823968=""><tr _ngcontent-ng-c2599823968=""><th _ngcontent-ng-c2599823968="">Time / ID</th><th _ngcontent-ng-c2599823968="">Student</th><th _ngcontent-ng-c2599823968="">Lecturer</th><th _ngcontent-ng-c2599823968="">Status</th></tr></thead><tbody _ngcontent-ng-c2599823968=""><!--container--><tr _ngcontent-ng-c2599823968=""><td _ngcontent-ng-c2599823968="" colspan="4" class="no-results-cell"><div _ngcontent-ng-c2599823968="" class="no-results-content"><svg _ngcontent-ng-c2599823968="" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path _ngcontent-ng-c2599823968="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><p _ngcontent-ng-c2599823968="">No consultations found matching your criteria.</p></div></td></tr><!--container--></tbody></table></div><!--container--></div></div></div></main><!--container--></div></app-admin-dashboard><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"52":"t0","53":"t1","55":"t2","56":"t3","63":"t4","70":"t5","81":"t6","83":"t7","84":"t8"},"c":{"52":[],"53":[],"55":[{"i":"t2","r":3,"e":{"0":2}}],"56":[],"63":[],"70":[],"81":[],"83":[],"84":[{"i":"t8","r":5,"e":{"0":4},"t":{"1":"t9","2":"t10","3":"t11"},"c":{"1":[{"i":"t9","r":1}],"2":[],"3":[]}}]}},{"t":{"13":"t12","14":"t13","74":"t14","98":"t15","112":"t16","113":"t17","114":"t18","115":"t19"},"c":{"13":[{"i":"t12","r":3,"e":{"0":2}}],"14":[],"74":[{"i":"t14","r":1,"x":3}],"98":[],"112":[],"113":[{"i":"t17","r":1}],"114":[],"115":[]}},{"c":{"0":[{"i":"c2599823968","r":1}]}}]}</script></body></html>`;