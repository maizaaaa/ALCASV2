export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.admin-layout[_ngcontent-ng-c1781988538] {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
}
.main-content[_ngcontent-ng-c1781988538] {
  flex: 1;
  overflow-y: auto;
  position: relative;
  background-color: #f8fafc;
}
.dashboard-modern-bg[_ngcontent-ng-c1781988538] {
  background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
  background-size: 24px 24px;
}
.ambient-glow[_ngcontent-ng-c1781988538] {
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
.dashboard-wrapper[_ngcontent-ng-c1781988538] {
  padding: 32px 40px;
  min-height: 100vh;
  font-family:
    "Inter",
    "Segoe UI",
    sans-serif;
  color: #1f2937;
}
.dashboard-header[_ngcontent-ng-c1781988538] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.6);
}
.page-title[_ngcontent-ng-c1781988538] {
  font-size: 32px;
  font-weight: 800;
  color: #0d2219;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c1781988538] {
  color: #64748b;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.btn-premium-solid[_ngcontent-ng-c1781988538] {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  background-color: #0d2219;
  color: white;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(13, 34, 25, 0.2);
  transition: all 0.3s ease;
}
.btn-premium-solid[_ngcontent-ng-c1781988538]:hover {
  background-color: #1a4331;
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(13, 34, 25, 0.3);
}
.btn-premium[_ngcontent-ng-c1781988538] {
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
.btn-premium[_ngcontent-ng-c1781988538]:hover {
  background-color: #0F766E;
  color: white;
  box-shadow: 0 8px 16px rgba(15, 118, 110, 0.2);
  transform: translateY(-2px);
}
.icon[_ngcontent-ng-c1781988538] {
  width: 18px;
  height: 18px;
}
.btn-text[_ngcontent-ng-c1781988538] {
  background: transparent;
  border: none;
  color: #64748b;
  font-weight: 700;
  cursor: pointer;
  padding: 10px;
  transition: 0.2s;
}
.btn-text[_ngcontent-ng-c1781988538]:hover {
  color: #0d2219;
  text-decoration: underline;
}
.glass-card[_ngcontent-ng-c1781988538] {
  background: rgba(255, 255, 255, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(13, 34, 25, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.5);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.filter-card[_ngcontent-ng-c1781988538] {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  padding: 20px 24px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.filter-group[_ngcontent-ng-c1781988538] {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.filter-group.flex-2[_ngcontent-ng-c1781988538] {
  flex: 2;
}
.filter-group[_ngcontent-ng-c1781988538]   label[_ngcontent-ng-c1781988538] {
  font-size: 12px;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.modern-input[_ngcontent-ng-c1781988538], 
.modern-select[_ngcontent-ng-c1781988538] {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  color: #1e293b;
  outline: none;
  transition: all 0.2s;
  background: rgba(255, 255, 255, 0.8);
  box-sizing: border-box;
}
.modern-input[_ngcontent-ng-c1781988538]:focus, 
.modern-select[_ngcontent-ng-c1781988538]:focus {
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
  background: white;
}
.input-with-icon[_ngcontent-ng-c1781988538] {
  position: relative;
}
.input-icon[_ngcontent-ng-c1781988538] {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: #94a3b8;
}
.input-with-icon[_ngcontent-ng-c1781988538]   input[_ngcontent-ng-c1781988538] {
  padding-left: 40px;
  width: 100%;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding-top: 12px;
  padding-bottom: 12px;
  font-size: 14px;
  box-sizing: border-box;
  outline: none;
  transition: all 0.2s;
  background: rgba(255, 255, 255, 0.8);
}
.input-with-icon[_ngcontent-ng-c1781988538]   input[_ngcontent-ng-c1781988538]:focus {
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20, 184, 166, 0.1);
  background: white;
}
.filter-actions[_ngcontent-ng-c1781988538] {
  padding-bottom: 4px;
}
.content-card[_ngcontent-ng-c1781988538] {
  overflow: hidden;
  padding: 24px;
}
.table-container[_ngcontent-ng-c1781988538] {
  overflow-x: auto;
}
.sophisticated-table[_ngcontent-ng-c1781988538] {
  width: 100%;
  border-collapse: collapse;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   th[_ngcontent-ng-c1781988538], 
.sophisticated-table[_ngcontent-ng-c1781988538]   td[_ngcontent-ng-c1781988538] {
  text-align: left;
  padding: 16px 20px;
  vertical-align: middle;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   th[_ngcontent-ng-c1781988538] {
  color: #5f6b7a;
  font-size: 11px;
  text-transform: uppercase;
  border-bottom: 2px solid #e2e8f0;
  letter-spacing: 0.5px;
  font-weight: 700;
  text-align: center;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   td[_ngcontent-ng-c1781988538] {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  vertical-align: middle;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   th[_ngcontent-ng-c1781988538]:nth-child(4), 
.sophisticated-table[_ngcontent-ng-c1781988538]   td[_ngcontent-ng-c1781988538]:nth-child(4) {
  text-align: center !important;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   th[_ngcontent-ng-c1781988538]:last-child, 
.sophisticated-table[_ngcontent-ng-c1781988538]   td[_ngcontent-ng-c1781988538]:last-child {
  text-align: center !important;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   td.actions-cell[_ngcontent-ng-c1781988538] {
  display: table-cell !important;
  text-align: center !important;
  vertical-align: middle !important;
  height: auto !important;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   tbody[_ngcontent-ng-c1781988538]   tr[_ngcontent-ng-c1781988538] {
  transition: background-color 0.2s ease;
}
.sophisticated-table[_ngcontent-ng-c1781988538]   tbody[_ngcontent-ng-c1781988538]   tr[_ngcontent-ng-c1781988538]:hover {
  background-color: rgba(248, 250, 252, 0.8);
}
.text-right[_ngcontent-ng-c1781988538] {
  text-align: right !important;
}
.text-center[_ngcontent-ng-c1781988538] {
  text-align: center !important;
}
.text-left[_ngcontent-ng-c1781988538] {
  text-align: left !important;
}
.log-id-text[_ngcontent-ng-c1781988538] {
  font-weight: 700;
  color: #0d2219;
  font-family: monospace;
  font-size: 14px;
}
.date-time-text[_ngcontent-ng-c1781988538] {
  font-size: 13px;
  color: #64748b;
  margin-top: 4px;
  font-weight: 500;
}
.participant-text[_ngcontent-ng-c1781988538] {
  font-size: 14px;
  color: #1e293b;
}
.text-muted[_ngcontent-ng-c1781988538] {
  color: #64748b;
  margin-top: 4px;
}
.reason-text[_ngcontent-ng-c1781988538] {
  font-size: 14px;
  color: #334155;
  max-width: 250px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.status-badge[_ngcontent-ng-c1781988538] {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: inline-block;
}
.status-badge.rejected[_ngcontent-ng-c1781988538], 
.status-badge.text-red-600[_ngcontent-ng-c1781988538] {
  background-color: #FEE2E2 !important;
  color: #DC2626 !important;
  border: 1px solid rgba(220, 38, 38, 0.25) !important;
}
.status-badge.cancelled[_ngcontent-ng-c1781988538], 
.status-badge.canceled[_ngcontent-ng-c1781988538], 
.status-badge.text-gray-500[_ngcontent-ng-c1781988538] {
  background-color: #F3F4F6 !important;
  color: #6B7280 !important;
  border: 1px solid rgba(107, 114, 128, 0.25) !important;
}
.status-badge.confirmed[_ngcontent-ng-c1781988538], 
.status-badge.text-blue-600[_ngcontent-ng-c1781988538] {
  background-color: #DBEAFE !important;
  color: #2563EB !important;
  border: 1px solid rgba(37, 99, 235, 0.25) !important;
}
.status-badge.completed[_ngcontent-ng-c1781988538], 
.status-badge.text-green-600[_ngcontent-ng-c1781988538] {
  background-color: #DCFCE7 !important;
  color: #16A34A !important;
  border: 1px solid rgba(22, 163, 74, 0.25) !important;
}
.status-badge.pending[_ngcontent-ng-c1781988538], 
.status-badge.text-amber-600[_ngcontent-ng-c1781988538] {
  background-color: #FEF3C7 !important;
  color: #D97706 !important;
  border: 1px solid rgba(217, 119, 6, 0.25) !important;
}
.status-badge.reschedule-pending[_ngcontent-ng-c1781988538], 
.status-badge.reschedule_pending[_ngcontent-ng-c1781988538], 
.status-badge.reschedule-request[_ngcontent-ng-c1781988538], 
.status-badge.reschedule_request[_ngcontent-ng-c1781988538], 
.status-badge.text-teal-600[_ngcontent-ng-c1781988538], 
.status-badge.text-teal-700[_ngcontent-ng-c1781988538] {
  background-color: #CCFBF1 !important;
  color: #0F766E !important;
  border: 1px solid rgba(15, 118, 110, 0.25) !important;
}
.status-badge.no-show[_ngcontent-ng-c1781988538], 
.status-badge.no_show[_ngcontent-ng-c1781988538], 
.status-badge.text-violet-600[_ngcontent-ng-c1781988538] {
  background-color: #EDE9FE !important;
  color: #7C3AED !important;
  border: 1px solid rgba(124, 58, 237, 0.25) !important;
}
.actions-cell[_ngcontent-ng-c1781988538] {
  text-align: right;
}
.action-btn[_ngcontent-ng-c1781988538] {
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
}
.view-btn[_ngcontent-ng-c1781988538] {
  background: #f1f5f9;
  color: #475569;
}
.view-btn[_ngcontent-ng-c1781988538]:hover {
  background: #e2e8f0;
  color: #0f172a;
}
.empty-state[_ngcontent-ng-c1781988538] {
  text-align: center;
  color: #64748b;
  padding: 40px !important;
  font-weight: 500;
  font-style: italic;
}
.modal-backdrop[_ngcontent-ng-c1781988538] {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(15, 23, 42, 0.4);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-container[_ngcontent-ng-c1781988538] {
  background: white;
  width: 100%;
  max-width: 550px;
  border-radius: 20px;
  box-shadow: 0 25px 50px -12px rgba(13, 34, 25, 0.25);
  border: 1px solid rgba(255, 255, 255, 0.5);
  overflow: hidden;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}
.modal-body[_ngcontent-ng-c1781988538] {
  padding: 28px;
  overflow-y: auto;
}
.fade-in-up[_ngcontent-ng-c1781988538] {
  animation: _ngcontent-ng-c1781988538_fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes _ngcontent-ng-c1781988538_fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.modal-header[_ngcontent-ng-c1781988538] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 24px 28px;
  border-bottom: 1px solid #f1f5f9;
}
.modal-header[_ngcontent-ng-c1781988538]   h2[_ngcontent-ng-c1781988538] {
  margin: 0;
  font-size: 20px;
  font-weight: 800;
  color: #0d2219;
  letter-spacing: -0.5px;
}
.modal-subtitle[_ngcontent-ng-c1781988538] {
  margin: 4px 0 0 0;
  font-size: 13px;
  color: #64748b;
  font-family: monospace;
}
.close-btn[_ngcontent-ng-c1781988538] {
  background: transparent;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 6px;
  border-radius: 8px;
  transition: 0.2s;
  display: flex;
}
.close-btn[_ngcontent-ng-c1781988538]:hover {
  background: #f1f5f9;
  color: #ef4444;
}
.status-banner[_ngcontent-ng-c1781988538] {
  padding: 14px;
  border-radius: 12px;
  margin-bottom: 24px;
  font-size: 14px;
  text-align: center;
  border: 1px solid transparent;
}
.completed-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-green-600[_ngcontent-ng-c1781988538] {
  background-color: #DCFCE7 !important;
  color: #16A34A !important;
  border-color: rgba(22, 163, 74, 0.25) !important;
}
.confirmed-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-blue-600[_ngcontent-ng-c1781988538] {
  background-color: #DBEAFE !important;
  color: #2563EB !important;
  border-color: rgba(37, 99, 235, 0.25) !important;
}
.pending-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-amber-600[_ngcontent-ng-c1781988538] {
  background-color: #FEF3C7 !important;
  color: #D97706 !important;
  border-color: rgba(217, 119, 6, 0.25) !important;
}
.reschedule-pending-bg[_ngcontent-ng-c1781988538], 
.reschedule_pending-bg[_ngcontent-ng-c1781988538], 
.reschedule-request-bg[_ngcontent-ng-c1781988538], 
.reschedule_request-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-teal-600[_ngcontent-ng-c1781988538], 
.status-banner.text-teal-700[_ngcontent-ng-c1781988538] {
  background-color: #CCFBF1 !important;
  color: #0F766E !important;
  border-color: rgba(15, 118, 110, 0.25) !important;
}
.no-show-bg[_ngcontent-ng-c1781988538], 
.no_show-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-violet-600[_ngcontent-ng-c1781988538] {
  background-color: #EDE9FE !important;
  color: #7C3AED !important;
  border-color: rgba(124, 58, 237, 0.25) !important;
}
.cancelled-bg[_ngcontent-ng-c1781988538], 
.canceled-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-gray-500[_ngcontent-ng-c1781988538] {
  background-color: #F3F4F6 !important;
  color: #6B7280 !important;
  border-color: rgba(107, 114, 128, 0.25) !important;
}
.rejected-bg[_ngcontent-ng-c1781988538], 
.status-banner.text-red-600[_ngcontent-ng-c1781988538] {
  background-color: #FEE2E2 !important;
  color: #DC2626 !important;
  border-color: rgba(220, 38, 38, 0.25) !important;
}
.detail-grid[_ngcontent-ng-c1781988538] {
  display: grid;
  grid-template-columns: 1fr 1fr;
  row-gap: 24px;
  column-gap: 0;
  margin-bottom: 24px;
}
.detail-grid[_ngcontent-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]:nth-child(odd) {
  border-right: 1px solid #e2e8f0;
  padding-right: 24px;
}
.detail-grid[_ngcontent-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]:nth-child(even) {
  padding-left: 24px;
}
.detail-group[_ngcontent-ng-c1781988538]   label[_ngcontent-ng-c1781988538] {
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  margin-bottom: 6px;
}
.detail-group[_ngcontent-ng-c1781988538]   p[_ngcontent-ng-c1781988538] {
  margin: 0;
  font-size: 14px;
  color: #1e293b;
  font-weight: 600;
}
.divider[_ngcontent-ng-c1781988538] {
  height: 1px;
  background-color: #f1f5f9;
  margin: 24px 0;
}
.full-width[_ngcontent-ng-c1781988538] {
  margin-bottom: 20px;
}
.text-box[_ngcontent-ng-c1781988538] {
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-size: 14px;
  color: #334155;
  line-height: 1.6;
  min-height: 60px;
}
.bg-gray[_ngcontent-ng-c1781988538] {
  background-color: #f8fafc;
  font-style: italic;
}
.modal-footer[_ngcontent-ng-c1781988538] {
  padding: 20px 28px;
  background-color: #f8fafc;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: flex-end;
}
.dark[_nghost-ng-c1781988538]   .admin-layout[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .admin-layout[_ngcontent-ng-c1781988538] {
  background:
    radial-gradient(
      circle at top right,
      #0a2d36 0%,
      #031317 50%,
      #020a0d 100%);
}
.dark[_nghost-ng-c1781988538]   .main-content[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .main-content[_ngcontent-ng-c1781988538] {
  background-color: transparent;
}
.dark[_nghost-ng-c1781988538]   .ambient-glow[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .ambient-glow[_ngcontent-ng-c1781988538] {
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
.dark[_nghost-ng-c1781988538]   .dashboard-modern-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .dashboard-modern-bg[_ngcontent-ng-c1781988538] {
  background-image: radial-gradient(rgba(45, 212, 191, 0.12) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
}
.dark[_nghost-ng-c1781988538]   .page-title[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .page-title[_ngcontent-ng-c1781988538] {
  background:
    linear-gradient(
      135deg,
      #ffffff 40%,
      #a5f3fc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}
.dark[_nghost-ng-c1781988538]   .page-subtitle[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .page-subtitle[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .glass-card[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .glass-card[_ngcontent-ng-c1781988538] {
  background: rgba(9, 29, 36, 0.65);
  -webkit-backdrop-filter: blur(20px);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(45, 212, 191, 0.15);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c1781988538]   .glass-card[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .glass-card[_ngcontent-ng-c1781988538]:hover {
  border-color: rgba(45, 212, 191, 0.35);
  box-shadow: 0 20px 40px -15px rgba(15, 118, 110, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c1781988538]   .filter-group[_ngcontent-ng-c1781988538]   label[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .filter-group[_ngcontent-ng-c1781988538]   label[_ngcontent-ng-c1781988538] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c1781988538]   .modern-input[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modern-input[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .modern-select[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modern-select[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .input-with-icon[_ngcontent-ng-c1781988538]   input[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .input-with-icon[_ngcontent-ng-c1781988538]   input[_ngcontent-ng-c1781988538] {
  background-color: #091d24;
  border-color: #1e3e46;
  color: #f1f5f9;
}
.dark[_nghost-ng-c1781988538]   .modern-input[_ngcontent-ng-c1781988538]:focus, .dark   [_nghost-ng-c1781988538]   .modern-input[_ngcontent-ng-c1781988538]:focus, 
.dark[_nghost-ng-c1781988538]   .modern-select[_ngcontent-ng-c1781988538]:focus, .dark   [_nghost-ng-c1781988538]   .modern-select[_ngcontent-ng-c1781988538]:focus, 
.dark[_nghost-ng-c1781988538]   .input-with-icon[_ngcontent-ng-c1781988538]   input[_ngcontent-ng-c1781988538]:focus, .dark   [_nghost-ng-c1781988538]   .input-with-icon[_ngcontent-ng-c1781988538]   input[_ngcontent-ng-c1781988538]:focus {
  border-color: #2dd4bf;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c1781988538]   .input-icon[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .input-icon[_ngcontent-ng-c1781988538] {
  color: #64748b;
}
.dark[_nghost-ng-c1781988538]   .btn-text[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .btn-text[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .btn-text[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .btn-text[_ngcontent-ng-c1781988538]:hover {
  color: #2dd4bf;
}
.dark[_nghost-ng-c1781988538]   .sophisticated-table[_ngcontent-ng-c1781988538]   th[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .sophisticated-table[_ngcontent-ng-c1781988538]   th[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c1781988538]   .sophisticated-table[_ngcontent-ng-c1781988538]   td[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .sophisticated-table[_ngcontent-ng-c1781988538]   td[_ngcontent-ng-c1781988538] {
  color: #cbd5e1;
  border-bottom: 1px solid rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c1781988538]   .sophisticated-table[_ngcontent-ng-c1781988538]   tbody[_ngcontent-ng-c1781988538]   tr[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .sophisticated-table[_ngcontent-ng-c1781988538]   tbody[_ngcontent-ng-c1781988538]   tr[_ngcontent-ng-c1781988538]:hover {
  background-color: rgba(45, 212, 191, 0.04);
}
.dark[_nghost-ng-c1781988538]   .log-id-text[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .log-id-text[_ngcontent-ng-c1781988538] {
  color: #2dd4bf;
}
.dark[_nghost-ng-c1781988538]   .date-time-text[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .date-time-text[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .participant-text[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .participant-text[_ngcontent-ng-c1781988538] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c1781988538]   .participant-text.text-muted[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .participant-text.text-muted[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .reason-text[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .reason-text[_ngcontent-ng-c1781988538] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c1781988538]   .empty-state[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .empty-state[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .status-badge.rejected[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.rejected[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-red-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-red-600[_ngcontent-ng-c1781988538] {
  background: rgba(220, 38, 38, 0.15) !important;
  color: #F87171 !important;
  border: 1px solid rgba(220, 38, 38, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .status-badge.cancelled[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.cancelled[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.canceled[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.canceled[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-gray-500[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-gray-500[_ngcontent-ng-c1781988538] {
  background: rgba(107, 114, 128, 0.15) !important;
  color: #9CA3AF !important;
  border: 1px solid rgba(107, 114, 128, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .status-badge.confirmed[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.confirmed[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-blue-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-blue-600[_ngcontent-ng-c1781988538] {
  background: rgba(37, 99, 235, 0.15) !important;
  color: #60A5FA !important;
  border: 1px solid rgba(37, 99, 235, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .status-badge.completed[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.completed[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-green-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-green-600[_ngcontent-ng-c1781988538] {
  background: rgba(22, 163, 74, 0.15) !important;
  color: #4ADE80 !important;
  border: 1px solid rgba(22, 163, 74, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .status-badge.pending[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.pending[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-amber-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-amber-600[_ngcontent-ng-c1781988538] {
  background: rgba(217, 119, 6, 0.15) !important;
  color: #FBBF24 !important;
  border: 1px solid rgba(217, 119, 6, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .status-badge.reschedule-pending[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.reschedule-pending[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.reschedule_pending[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.reschedule_pending[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.reschedule-request[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.reschedule-request[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.reschedule_request[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.reschedule_request[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-teal-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-teal-600[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-teal-700[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-teal-700[_ngcontent-ng-c1781988538] {
  background: rgba(15, 118, 110, 0.15) !important;
  color: #2DD4BF !important;
  border: 1px solid rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .status-badge.no-show[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.no-show[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.no_show[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.no_show[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-badge.text-violet-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-badge.text-violet-600[_ngcontent-ng-c1781988538] {
  background: rgba(124, 58, 237, 0.15) !important;
  color: #A78BFA !important;
  border: 1px solid rgba(124, 58, 237, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .view-btn[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .view-btn[_ngcontent-ng-c1781988538] {
  background: transparent;
  color: #2dd4bf;
  border: 1px solid rgba(45, 212, 191, 0.4);
  box-shadow: 0 2px 8px rgba(45, 212, 191, 0.05);
}
.dark[_nghost-ng-c1781988538]   .view-btn[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .view-btn[_ngcontent-ng-c1781988538]:hover {
  background: #2dd4bf;
  color: #020a0d;
  border-color: #2dd4bf;
  box-shadow: 0 4px 12px rgba(45, 212, 191, 0.3);
}
.dark[_nghost-ng-c1781988538]   .btn-premium-solid[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .btn-premium-solid[_ngcontent-ng-c1781988538] {
  background:
    linear-gradient(
      135deg,
      #14b8a6 0%,
      #0d9488 100%);
  color: #020a0d;
  box-shadow: 0 4px 14px rgba(20, 184, 166, 0.4);
  font-weight: 700;
}
.dark[_nghost-ng-c1781988538]   .btn-premium-solid[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .btn-premium-solid[_ngcontent-ng-c1781988538]:hover {
  background:
    linear-gradient(
      135deg,
      #2dd4bf 0%,
      #14b8a6 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(20, 184, 166, 0.6);
}
.dark[_nghost-ng-c1781988538]   .btn-premium[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .btn-premium[_ngcontent-ng-c1781988538] {
  background-color: #091d24;
  border-color: #2dd4bf;
  color: #2dd4bf;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}
.dark[_nghost-ng-c1781988538]   .btn-premium[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .btn-premium[_ngcontent-ng-c1781988538]:hover {
  background-color: #2dd4bf;
  color: #020a0d;
  box-shadow: 0 8px 16px rgba(45, 212, 191, 0.25);
  transform: translateY(-2px);
}
.dark[_nghost-ng-c1781988538]   .btn-premium[_ngcontent-ng-c1781988538]:disabled, .dark   [_nghost-ng-c1781988538]   .btn-premium[_ngcontent-ng-c1781988538]:disabled {
  border-color: #1e3e46;
  color: #475569;
}
.dark[_nghost-ng-c1781988538]   .modal-backdrop[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modal-backdrop[_ngcontent-ng-c1781988538] {
  background-color: rgba(2, 10, 13, 0.7);
}
.dark[_nghost-ng-c1781988538]   .modal-container[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modal-container[_ngcontent-ng-c1781988538] {
  background: rgba(9, 29, 36, 0.95);
  border: 1px solid rgba(45, 212, 191, 0.2);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
}
.dark[_nghost-ng-c1781988538]   .modal-header[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modal-header[_ngcontent-ng-c1781988538] {
  border-bottom: 1px solid rgba(45, 212, 191, 0.15);
  background:
    linear-gradient(
      135deg,
      rgba(15, 118, 110, 0.15),
      rgba(9, 29, 36, 0.15));
}
.dark[_nghost-ng-c1781988538]   .modal-header[_ngcontent-ng-c1781988538]   h2[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modal-header[_ngcontent-ng-c1781988538]   h2[_ngcontent-ng-c1781988538] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c1781988538]   .modal-subtitle[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modal-subtitle[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .close-btn[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .close-btn[_ngcontent-ng-c1781988538] {
  color: #94a3b8;
}
.dark[_nghost-ng-c1781988538]   .close-btn[_ngcontent-ng-c1781988538]:hover, .dark   [_nghost-ng-c1781988538]   .close-btn[_ngcontent-ng-c1781988538]:hover {
  color: #ef4444;
  background: rgba(255, 255, 255, 0.05);
}
.dark[_nghost-ng-c1781988538]   .completed-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .completed-bg[_ngcontent-ng-c1781988538] {
  background-color: rgba(16, 185, 129, 0.1);
  color: #34d399;
  border-color: rgba(16, 185, 129, 0.25);
}
.dark[_nghost-ng-c1781988538]   .confirmed-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .confirmed-bg[_ngcontent-ng-c1781988538] {
  background-color: rgba(45, 212, 191, 0.1);
  color: #2dd4bf;
  border-color: rgba(45, 212, 191, 0.25);
}
.dark[_nghost-ng-c1781988538]   .pending-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .pending-bg[_ngcontent-ng-c1781988538] {
  background-color: rgba(245, 158, 11, 0.1);
  color: #fbbf24;
  border-color: rgba(245, 158, 11, 0.25);
}
.dark[_nghost-ng-c1781988538]   .reschedule-pending-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .reschedule-pending-bg[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .reschedule_pending-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .reschedule_pending-bg[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .reschedule-request-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .reschedule-request-bg[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .reschedule_request-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .reschedule_request-bg[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-banner.text-teal-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-banner.text-teal-600[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-banner.text-teal-700[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-banner.text-teal-700[_ngcontent-ng-c1781988538] {
  background-color: rgba(15, 118, 110, 0.15) !important;
  color: #2dd4bf !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .no-show-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .no-show-bg[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .no_show-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .no_show-bg[_ngcontent-ng-c1781988538], 
.dark[_nghost-ng-c1781988538]   .status-banner.text-violet-600[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .status-banner.text-violet-600[_ngcontent-ng-c1781988538] {
  background-color: rgba(124, 58, 237, 0.15) !important;
  color: #a78bfa !important;
  border-color: rgba(124, 58, 237, 0.3) !important;
}
.dark[_nghost-ng-c1781988538]   .cancelled-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .cancelled-bg[_ngcontent-ng-c1781988538] {
  background-color: rgba(100, 116, 139, 0.1);
  color: #94a3b8;
  border-color: rgba(100, 116, 139, 0.25);
}
.dark[_nghost-ng-c1781988538]   .rejected-bg[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .rejected-bg[_ngcontent-ng-c1781988538] {
  background-color: rgba(239, 68, 68, 0.1);
  color: #f87171;
  border-color: rgba(239, 68, 68, 0.25);
}
.dark[_nghost-ng-c1781988538]   .detail-grid[_ngcontent-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]:nth-child(odd), .dark   [_nghost-ng-c1781988538]   .detail-grid[_ngcontent-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]:nth-child(odd) {
  border-right-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]   label[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]   label[_ngcontent-ng-c1781988538] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]   p[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]   p[_ngcontent-ng-c1781988538] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c1781988538]   .divider[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .divider[_ngcontent-ng-c1781988538] {
  background-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c1781988538]   .text-box[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .text-box[_ngcontent-ng-c1781988538] {
  border-color: rgba(45, 212, 191, 0.15);
  color: #cbd5e1;
  background-color: rgba(9, 29, 36, 0.4);
}
.dark[_nghost-ng-c1781988538]   .text-box.bg-gray[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .text-box.bg-gray[_ngcontent-ng-c1781988538] {
  background-color: rgba(9, 29, 36, 0.6);
  color: #cbd5e1;
}
.dark[_nghost-ng-c1781988538]   .modal-footer[_ngcontent-ng-c1781988538], .dark   [_nghost-ng-c1781988538]   .modal-footer[_ngcontent-ng-c1781988538] {
  background-color: rgba(9, 29, 36, 0.95);
  border-top: 1px solid rgba(45, 212, 191, 0.15);
}
@media (max-width: 1024px) {
  .dashboard-wrapper[_ngcontent-ng-c1781988538] {
    padding: 24px 32px;
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c1781988538] {
    padding: 20px 16px;
  }
  .dashboard-header[_ngcontent-ng-c1781988538] {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  .btn-premium[_ngcontent-ng-c1781988538], 
   .btn-premium-solid[_ngcontent-ng-c1781988538] {
    width: 100%;
    justify-content: center;
  }
  .filter-card[_ngcontent-ng-c1781988538] {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
    padding: 16px;
  }
  .filter-group[_ngcontent-ng-c1781988538] {
    width: 100%;
  }
  .filter-actions[_ngcontent-ng-c1781988538] {
    width: 100%;
    text-align: center;
  }
  .filter-actions[_ngcontent-ng-c1781988538]   .btn-text[_ngcontent-ng-c1781988538] {
    width: 100%;
  }
  .detail-grid[_ngcontent-ng-c1781988538] {
    grid-template-columns: 1fr;
    row-gap: 16px;
  }
  .detail-grid[_ngcontent-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]:nth-child(odd) {
    border-right: none;
    padding-right: 0;
  }
  .detail-grid[_ngcontent-ng-c1781988538]   .detail-group[_ngcontent-ng-c1781988538]:nth-child(even) {
    padding-left: 0;
  }
  .modal-container[_ngcontent-ng-c1781988538] {
    width: 95%;
    max-height: 95vh;
  }
}
/*# sourceMappingURL=/consultation-logs.css.map */</style><style ng-app-id="ng">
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
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-consultation-logs _nghost-ng-c1781988538="" ngh="1"><div _ngcontent-ng-c1781988538="" class="admin-layout"><app-sidebar _ngcontent-ng-c1781988538="" _nghost-ng-c578586610="" ngh="0"><aside _ngcontent-ng-c578586610="" class="sidebar"><div _ngcontent-ng-c578586610="" class="sidebar-header"><div _ngcontent-ng-c578586610="" class="brand-icon">AL</div><h2 _ngcontent-ng-c578586610="">ALCAS</h2><span _ngcontent-ng-c578586610="" class="role-badge">Admin</span></div><nav _ngcontent-ng-c578586610="" class="sidebar-nav"><a _ngcontent-ng-c578586610="" routerlink="/admin" routerlinkactive="active" class="nav-item" href="/admin" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c578586610="">Overview</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/users" routerlinkactive="active" class="nav-item" href="/admin/users" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c578586610="">User Management</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/logs" routerlinkactive="active" class="nav-item active" href="/admin/logs" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c578586610="">Consultation Logs</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/attendance" routerlinkactive="active" class="nav-item" href="/admin/attendance" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg><span _ngcontent-ng-c578586610="">Attendance Tracking</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/analytics" routerlinkactive="active" class="nav-item" href="/admin/analytics" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c578586610="">Analytics &amp; Reports</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/broadcasts" routerlinkactive="active" class="nav-item" href="/admin/broadcasts" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg><span _ngcontent-ng-c578586610="">Announcements</span></a><a _ngcontent-ng-c578586610="" routerlink="/admin/settings" routerlinkactive="active" class="nav-item" href="/admin/settings" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span _ngcontent-ng-c578586610="">System Settings</span></a><div _ngcontent-ng-c578586610="" class="notif-sidebar-container"><button _ngcontent-ng-c578586610="" title="Toggle Quick Drawer Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="notif-left"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c578586610="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c578586610="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c578586610="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c578586610="" class="sidebar-footer"><button _ngcontent-ng-c578586610="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c578586610="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c578586610="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c578586610="" class="drawer-header"><div _ngcontent-ng-c578586610="" class="drawer-title-area"><div _ngcontent-ng-c578586610="" class="title-with-badge"><h3 _ngcontent-ng-c578586610="">Notifications</h3><!--container--></div><p _ngcontent-ng-c578586610="" class="drawer-subtitle">System alerts, user signups, and consultation activities</p></div><div _ngcontent-ng-c578586610="" class="drawer-header-actions"><div _ngcontent-ng-c578586610="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c578586610="" class="switch-label">On</span><div _ngcontent-ng-c578586610="" class="toggle-pill on"><span _ngcontent-ng-c578586610="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c578586610="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><!--container--><div _ngcontent-ng-c578586610="" class="drawer-body"><!--container--><div _ngcontent-ng-c578586610="" class="drawer-empty-state"><div _ngcontent-ng-c578586610="" class="empty-icon-wrap"><svg _ngcontent-ng-c578586610="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c578586610="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c578586610="">All Caught Up!</h4><p _ngcontent-ng-c578586610="">You have no pending admin notifications at the moment.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div></app-sidebar><main _ngcontent-ng-c1781988538="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c1781988538="" class="ambient-glow"></div><div _ngcontent-ng-c1781988538="" class="dashboard-wrapper relative z-10"><div _ngcontent-ng-c1781988538="" class="dashboard-header glass-header"><div _ngcontent-ng-c1781988538=""><h1 _ngcontent-ng-c1781988538="" class="page-title">Consultation Logs</h1><p _ngcontent-ng-c1781988538="" class="page-subtitle">Track and review all departmental consultation records.</p></div><button _ngcontent-ng-c1781988538="" class="btn-premium" jsaction="click:;"><svg _ngcontent-ng-c1781988538="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="icon"><path _ngcontent-ng-c1781988538="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg> Export Excel </button></div><div _ngcontent-ng-c1781988538="" class="filter-card glass-card"><div _ngcontent-ng-c1781988538="" class="filter-group flex-2"><label _ngcontent-ng-c1781988538="">Search Logs</label><div _ngcontent-ng-c1781988538="" class="input-with-icon"><svg _ngcontent-ng-c1781988538="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="input-icon"><path _ngcontent-ng-c1781988538="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg><input _ngcontent-ng-c1781988538="" type="text" placeholder="Search ID, Student, Lecturer, or Reason..." value="" class="ng-untouched ng-pristine ng-valid" jsaction="input:;blur:;compositionstart:;compositionend:;"></div></div><div _ngcontent-ng-c1781988538="" class="filter-group"><label _ngcontent-ng-c1781988538="">Status</label><select _ngcontent-ng-c1781988538="" class="modern-select ng-untouched ng-pristine ng-valid" jsaction="change:;blur:;"><option _ngcontent-ng-c1781988538="" value="ALL">All Statuses</option><option _ngcontent-ng-c1781988538="" value="CONFIRMED">Confirmed</option><option _ngcontent-ng-c1781988538="" value="PENDING">Pending</option><option _ngcontent-ng-c1781988538="" value="RESCHEDULE-PENDING">Reschedule Pending</option><option _ngcontent-ng-c1781988538="" value="COMPLETED">Completed</option><option _ngcontent-ng-c1781988538="" value="CANCELLED">Cancelled</option><option _ngcontent-ng-c1781988538="" value="NO-SHOW">No-Show</option><option _ngcontent-ng-c1781988538="" value="REJECTED">Rejected</option></select></div><div _ngcontent-ng-c1781988538="" class="filter-group"><label _ngcontent-ng-c1781988538="">Specific Date</label><input _ngcontent-ng-c1781988538="" type="date" class="modern-input ng-untouched ng-pristine ng-valid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div><div _ngcontent-ng-c1781988538="" class="filter-actions"><button _ngcontent-ng-c1781988538="" class="btn-text" jsaction="click:;">Clear Filters</button></div></div><div _ngcontent-ng-c1781988538="" class="content-card glass-card"><div _ngcontent-ng-c1781988538="" class="table-container"><table _ngcontent-ng-c1781988538="" class="sophisticated-table"><thead _ngcontent-ng-c1781988538=""><tr _ngcontent-ng-c1781988538=""><th _ngcontent-ng-c1781988538="">Log Details</th><th _ngcontent-ng-c1781988538="">Participants</th><th _ngcontent-ng-c1781988538="">Reason for Visit</th><th _ngcontent-ng-c1781988538="">Status</th><th _ngcontent-ng-c1781988538="" class="text-right">Action</th></tr></thead><tbody _ngcontent-ng-c1781988538=""><!--container--><tr _ngcontent-ng-c1781988538=""><td _ngcontent-ng-c1781988538="" colspan="5" class="empty-state"> No logs found matching your filters. </td></tr><!--container--><!--container--></tbody></table></div></div></div><!--container--></main></div></app-consultation-logs><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"52":"t6","53":"t7","55":"t8","56":"t9","63":"t10","70":"t11","81":"t12","83":"t13","84":"t14"},"c":{"52":[],"53":[],"55":[{"i":"t8","r":3,"e":{"0":2}}],"56":[],"63":[],"70":[],"81":[],"83":[],"84":[{"i":"t14","r":5,"e":{"0":4},"t":{"1":"t15","2":"t16","3":"t17"},"c":{"1":[{"i":"t15","r":1}],"2":[],"3":[]}}]}},{"t":{"66":"t71","67":"t72","68":"t73","69":"t74"},"c":{"66":[],"67":[{"i":"t72","r":1}],"68":[],"69":[]}},{"c":{"0":[{"i":"c1781988538","r":1}]}}]}</script></body></html>`;