export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
[_nghost-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
}
.student-card[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
}
.lecturer-avatar[_ngcontent-ng-c2489407050] {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background:
    linear-gradient(
      135deg,
      rgba(15, 118, 110, 0.15),
      rgba(20, 184, 166, 0.25));
  color: #0F766E;
  border: 1px solid rgba(15, 118, 110, 0.2);
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-weight: 800 !important;
  font-size: 17px !important;
  display: flex;
  align-items: center;
  justify-content: center;
}
.dark[_nghost-ng-c2489407050]   .lecturer-avatar[_ngcontent-ng-c2489407050], .dark   [_nghost-ng-c2489407050]   .lecturer-avatar[_ngcontent-ng-c2489407050] {
  background:
    linear-gradient(
      135deg,
      rgba(15, 118, 110, 0.35),
      rgba(20, 184, 166, 0.45));
  color: #2dd4bf;
  border-color: rgba(45, 212, 191, 0.35);
}
.lecturer-name[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 15px !important;
  font-weight: 700 !important;
  line-height: 1.35 !important;
}
.consultation-reason[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 13px !important;
  font-weight: 400 !important;
  line-height: 1.45 !important;
}
.date-text[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 13px !important;
  font-weight: 600 !important;
}
.time-text[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 12px !important;
  font-weight: 500 !important;
}
.location-pill[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 12px !important;
  font-weight: 500 !important;
}
.status-pill[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 10.5px !important;
  font-weight: 700 !important;
  letter-spacing: 0.5px !important;
  text-transform: uppercase !important;
}
.modal-section-title[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 17px !important;
  font-weight: 700 !important;
}
.modal-label[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 10.5px !important;
  font-weight: 700 !important;
  letter-spacing: 0.5px !important;
  text-transform: uppercase !important;
}
.modal-val[_ngcontent-ng-c2489407050] {
  font-family: "Plus Jakarta Sans", sans-serif !important;
  font-size: 13.5px !important;
  font-weight: 600 !important;
}
.action-icon-btn[_ngcontent-ng-c2489407050] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 0.75rem;
  transition:
    background-color 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
  cursor: pointer;
  outline: none;
}
.action-icon-btn[_ngcontent-ng-c2489407050]:active {
  opacity: 0.8;
}
.action-icon-btn.btn-view[_ngcontent-ng-c2489407050] {
  background-color: #f1f5f9;
  border: 1px solid #e2e8f0;
  color: #475569;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-view[_ngcontent-ng-c2489407050], .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-view[_ngcontent-ng-c2489407050] {
  background-color: #1e293b;
  border-color: #334155;
  color: #94a3b8;
}
.action-icon-btn.btn-view[_ngcontent-ng-c2489407050]:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-view[_ngcontent-ng-c2489407050]:hover, .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-view[_ngcontent-ng-c2489407050]:hover {
  background-color: #334155;
  color: #f8fafc;
}
.action-icon-btn.btn-reschedule[_ngcontent-ng-c2489407050] {
  background-color: #f0f9ff;
  border: 1px solid #bae6fd;
  color: #0284c7;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-reschedule[_ngcontent-ng-c2489407050], .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-reschedule[_ngcontent-ng-c2489407050] {
  background-color: rgba(12, 74, 110, 0.4);
  border-color: rgba(3, 105, 161, 0.5);
  color: #38bdf8;
}
.action-icon-btn.btn-reschedule[_ngcontent-ng-c2489407050]:hover {
  background-color: #e0f2fe;
  color: #0369a1;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-reschedule[_ngcontent-ng-c2489407050]:hover, .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-reschedule[_ngcontent-ng-c2489407050]:hover {
  background-color: rgba(12, 74, 110, 0.7);
  color: #7dd3fc;
}
.action-icon-btn.btn-accept[_ngcontent-ng-c2489407050] {
  background-color: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #059669;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-accept[_ngcontent-ng-c2489407050], .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-accept[_ngcontent-ng-c2489407050] {
  background-color: rgba(6, 78, 59, 0.4);
  border-color: rgba(5, 150, 105, 0.5);
  color: #34d399;
}
.action-icon-btn.btn-accept[_ngcontent-ng-c2489407050]:hover {
  background-color: #d1fae5;
  color: #047857;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-accept[_ngcontent-ng-c2489407050]:hover, .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-accept[_ngcontent-ng-c2489407050]:hover {
  background-color: rgba(6, 78, 59, 0.7);
  color: #6ee7b7;
}
.action-icon-btn.btn-reject[_ngcontent-ng-c2489407050] {
  background-color: #fff1f2;
  border: 1px solid #fecdd3;
  color: #e11d48;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-reject[_ngcontent-ng-c2489407050], .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-reject[_ngcontent-ng-c2489407050] {
  background-color: rgba(136, 19, 55, 0.4);
  border-color: rgba(225, 29, 72, 0.5);
  color: #fb7185;
}
.action-icon-btn.btn-reject[_ngcontent-ng-c2489407050]:hover {
  background-color: #ffe4e6;
  color: #be123c;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-reject[_ngcontent-ng-c2489407050]:hover, .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-reject[_ngcontent-ng-c2489407050]:hover {
  background-color: rgba(136, 19, 55, 0.7);
  color: #fda4af;
}
.action-icon-btn.btn-cancel[_ngcontent-ng-c2489407050] {
  background-color: #fef2f2;
  border: 1px solid #fee2e2;
  color: #dc2626;
}
.dark[_nghost-ng-c2489407050]   .action-icon-btn.btn-cancel[_ngcontent-ng-c2489407050], .dark   [_nghost-ng-c2489407050]   .action-icon-btn.btn-cancel[_ngcontent-ng-c2489407050] {
  background-color: rgba(127, 29, 29, 0.3);
  border-color: rgba(220, 38, 38, 0.4);
  color: #fca5a5;
}
.action-icon-btn.btn-cancel[_ngcontent-ng-c2489407050]:hover {
  background-color: #fee2e2;
  color: #b91c1c;
}
.reschedule-card[_ngcontent-ng-c2489407050] {
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
}
.reschedule-textarea[_ngcontent-ng-c2489407050] {
  box-sizing: border-box !important;
  width: 100% !important;
  max-width: 100% !important;
  display: block !important;
  word-break: break-word !important;
  overflow-wrap: break-word !important;
  white-space: pre-wrap !important;
  overflow-y: auto !important;
  line-height: 1.5 !important;
  font-family: inherit !important;
}
.reschedule-textarea[_ngcontent-ng-c2489407050]:focus {
  border-color: #0d9488 !important;
}
/*# sourceMappingURL=/student-appointments.css.map */</style><style ng-app-id="ng">@import "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";


[_nghost-ng-c4009517580] {
  display: block;
  width: 100%;
  height: 70px;
  position: relative;
  z-index: 1000;
  font-family: "Plus Jakarta Sans", sans-serif;
}
.student-navbar[_ngcontent-ng-c4009517580] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  z-index: 1000;
  background:
    linear-gradient(
      135deg,
      #0F766E 0%,
      #0b554f 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 4px 20px rgba(15, 118, 110, 0.25);
  padding: 0 24px;
  transition: all 0.3s ease;
}
.navbar-container[_ngcontent-ng-c4009517580] {
  max-width: 1280px;
  margin: 0 auto;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  position: relative;
}
.brand-section[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.brand-icon[_ngcontent-ng-c4009517580] {
  width: 40px;
  height: 40px;
  background:
    linear-gradient(
      135deg,
      #ffffff,
      #ccfbf1);
  color: #0F766E;
  font-weight: 800;
  font-size: 16px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.brand-text[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 10px;
}
.brand-title[_ngcontent-ng-c4009517580] {
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.5px;
}
.role-badge.student[_ngcontent-ng-c4009517580] {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 10px;
  border-radius: 20px;
  background-color: rgba(252, 194, 94, 0.2) !important;
  color: #ffc156 !important;
  border: 1px solid rgb(252, 194, 94) !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
.desktop-nav[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
}
.nav-item[_ngcontent-ng-c4009517580] {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.15px;
  color: #e2e8f0;
  text-decoration: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
  white-space: nowrap;
}
.nav-icon[_ngcontent-ng-c4009517580] {
  width: 17px;
  height: 17px;
  transition: transform 0.2s ease;
}
.nav-item[_ngcontent-ng-c4009517580]:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.14);
  border-color: rgba(255, 255, 255, 0.2);
}
.nav-item.active[_ngcontent-ng-c4009517580] {
  background-color: rgba(255, 255, 255, 0.22);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.38);
  font-weight: 700;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
}
.settings-nav-item[_ngcontent-ng-c4009517580] {
  gap: 7px;
  padding: 5px 12px 5px 6px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 20px;
}
.settings-nav-item[_ngcontent-ng-c4009517580]:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.45);
}
.nav-avatar-circle[_ngcontent-ng-c4009517580] {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background:
    linear-gradient(
      135deg,
      #ffffff,
      #ccfbf1);
  color: #0F766E;
  font-weight: 800;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  flex-shrink: 0;
}
.nav-student-name[_ngcontent-ng-c4009517580] {
  font-weight: 700;
  font-size: 13px;
  color: #ffffff;
  letter-spacing: 0.1px;
}
.settings-divider[_ngcontent-ng-c4009517580] {
  color: rgba(255, 255, 255, 0.4);
  font-size: 10px;
  margin: 0 1px;
}
.setting-gear-icon[_ngcontent-ng-c4009517580] {
  width: 15px;
  height: 15px;
  transition: transform 0.3s ease;
}
.settings-nav-item[_ngcontent-ng-c4009517580]:hover   .setting-gear-icon[_ngcontent-ng-c4009517580] {
  transform: rotate(60deg);
}
.controls-section[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 16px;
}
.theme-toggle-btn[_ngcontent-ng-c4009517580] {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 10px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.theme-toggle-btn[_ngcontent-ng-c4009517580]:hover {
  background: rgba(255, 255, 255, 0.22);
  border-color: #ffffff;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.2);
}
.control-icon[_ngcontent-ng-c4009517580] {
  width: 18px;
  height: 18px;
}
.user-profile-badge[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  text-decoration: none;
  cursor: pointer;
  border-radius: 15px;
  transition: background 0.2s;
}
.user-profile-badge[_ngcontent-ng-c4009517580]:hover {
  background: rgba(255, 255, 255, 0.1);
}
.avatar-circle[_ngcontent-ng-c4009517580] {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background:
    linear-gradient(
      135deg,
      #ffffff,
      #ccfbf1);
  color: #0F766E;
  font-weight: 800;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
.user-name[_ngcontent-ng-c4009517580] {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}
.logout-btn[_ngcontent-ng-c4009517580] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: transparent;
  border: 1px solid rgba(254, 202, 202, 0.3);
  border-radius: 10px;
  color: #fecaca;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.logout-btn[_ngcontent-ng-c4009517580]:hover {
  background: rgba(239, 68, 68, 0.25);
  border-color: #f87171;
  color: #ffffff;
}
.hamburger-btn[_ngcontent-ng-c4009517580], 
.mobile-toggle-btn[_ngcontent-ng-c4009517580] {
  display: none !important;
  padding: 8px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
}
.hamburger-btn[_ngcontent-ng-c4009517580]:hover, 
.mobile-toggle-btn[_ngcontent-ng-c4009517580]:hover {
  background: rgba(255, 255, 255, 0.15);
}
.mobile-drawer[_ngcontent-ng-c4009517580], 
.mobile-menu[_ngcontent-ng-c4009517580] {
  display: none;
  background-color: #0b554f;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  padding: 12px 24px;
}
.mobile-nav[_ngcontent-ng-c4009517580] {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mobile-nav-item[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #e2e8f0;
  text-decoration: none;
  transition: all 0.2s ease;
}
.mobile-nav-item[_ngcontent-ng-c4009517580]:hover, 
.mobile-nav-item.active[_ngcontent-ng-c4009517580] {
  background-color: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  font-weight: 700;
}
.dark[_nghost-ng-c4009517580]   .student-navbar[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .student-navbar[_ngcontent-ng-c4009517580] {
  background: #0B191E !important;
  border-bottom: 1px solid rgba(45, 212, 191, 0.2) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4) !important;
}
.dark[_nghost-ng-c4009517580]   .brand-icon[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .brand-icon[_ngcontent-ng-c4009517580] {
  background:
    linear-gradient(
      135deg,
      #14b8a6,
      #115e59) !important;
  color: #ffffff !important;
}
.dark[_nghost-ng-c4009517580]   .role-badge.student[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .role-badge.student[_ngcontent-ng-c4009517580] {
  background-color: rgba(254, 240, 138, 0.15) !important;
  color: #fef08a !important;
  border-color: rgba(254, 240, 138, 0.4) !important;
}
.dark[_nghost-ng-c4009517580]   .nav-item[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .nav-item[_ngcontent-ng-c4009517580] {
  color: #94a3b8;
}
.dark[_nghost-ng-c4009517580]   .nav-item[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .nav-item[_ngcontent-ng-c4009517580]:hover {
  color: #2dd4bf;
  background-color: rgba(45, 212, 191, 0.08);
}
.dark[_nghost-ng-c4009517580]   .nav-item.active[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .nav-item.active[_ngcontent-ng-c4009517580] {
  background-color: rgba(45, 212, 191, 0.15) !important;
  color: #2dd4bf !important;
  border: 1px solid rgba(45, 212, 191, 0.3) !important;
  border-left: 1px solid rgba(45, 212, 191, 0.3) !important;
  box-shadow: none !important;
}
.dark[_nghost-ng-c4009517580]   .theme-toggle-btn[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .theme-toggle-btn[_ngcontent-ng-c4009517580] {
  background: rgba(45, 212, 191, 0.1) !important;
  border-color: rgba(45, 212, 191, 0.25) !important;
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c4009517580]   .theme-toggle-btn[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .theme-toggle-btn[_ngcontent-ng-c4009517580]:hover {
  background: rgba(45, 212, 191, 0.2) !important;
  border-color: #2dd4bf !important;
  color: #ffffff !important;
}
.dark[_nghost-ng-c4009517580]   .avatar-circle[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .avatar-circle[_ngcontent-ng-c4009517580], 
.dark[_nghost-ng-c4009517580]   .nav-avatar-circle[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .nav-avatar-circle[_ngcontent-ng-c4009517580] {
  background: #0d9488 !important;
  color: #ffffff !important;
}
.dark[_nghost-ng-c4009517580]   .settings-divider[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .settings-divider[_ngcontent-ng-c4009517580] {
  color: rgba(45, 212, 191, 0.4);
}
.dark[_nghost-ng-c4009517580]   .logout-btn[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .logout-btn[_ngcontent-ng-c4009517580] {
  border-color: rgba(251, 113, 133, 0.4) !important;
  color: #fda4af !important;
}
.dark[_nghost-ng-c4009517580]   .logout-btn[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .logout-btn[_ngcontent-ng-c4009517580]:hover {
  background-color: rgba(244, 63, 94, 0.2) !important;
  border-color: #fb7185 !important;
  color: #ffffff !important;
}
.dark[_nghost-ng-c4009517580]   .mobile-drawer[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .mobile-drawer[_ngcontent-ng-c4009517580] {
  background-color: #0B191E !important;
}
.notif-wrapper[_ngcontent-ng-c4009517580] {
  position: relative;
  display: inline-block;
}
.notif-toggle-btn[_ngcontent-ng-c4009517580] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 10px;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.notif-toggle-btn[_ngcontent-ng-c4009517580]:hover, 
.notif-toggle-btn.active[_ngcontent-ng-c4009517580] {
  background: rgba(255, 255, 255, 0.22);
  border-color: #ffffff;
  box-shadow: 0 0 10px rgba(255, 255, 255, 0.2);
}
.notif-toggle-btn.muted[_ngcontent-ng-c4009517580] {
  opacity: 0.75;
}
.notif-badge[_ngcontent-ng-c4009517580] {
  position: absolute;
  top: -4px;
  right: -4px;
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
  padding: 0 4px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #0F766E;
  box-shadow: 0 2px 6px rgba(239, 68, 68, 0.4);
  animation: _ngcontent-ng-c4009517580_pulse-badge 2s infinite;
}
@keyframes _ngcontent-ng-c4009517580_pulse-badge {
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
.notif-muted-dot[_ngcontent-ng-c4009517580] {
  position: absolute;
  top: 2px;
  right: 2px;
  width: 8px;
  height: 8px;
  background-color: #94a3b8;
  border-radius: 50%;
  border: 1px solid #0F766E;
}
.notif-dropdown[_ngcontent-ng-c4009517580] {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 400px;
  max-width: calc(100vw - 32px);
  background: #ffffff;
  border: 1px solid rgba(15, 118, 110, 0.15);
  border-radius: 16px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  overflow: hidden;
  z-index: 200;
  animation: _ngcontent-ng-c4009517580_fadeInDown 0.2s ease-out;
}
@keyframes _ngcontent-ng-c4009517580_fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.notif-dropdown-header[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
}
.notif-header-title[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 8px;
}
.title-text[_ngcontent-ng-c4009517580] {
  font-weight: 700;
  font-size: 15px;
  color: #0f172a;
}
.unread-pill[_ngcontent-ng-c4009517580] {
  font-size: 11px;
  font-weight: 700;
  background: #ccfbf1;
  color: #0f766e;
  padding: 2px 8px;
  border-radius: 12px;
}
.notif-switch-box[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
}
.switch-label[_ngcontent-ng-c4009517580] {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.toggle-pill[_ngcontent-ng-c4009517580] {
  width: 36px;
  height: 20px;
  background-color: #cbd5e1;
  border-radius: 999px;
  padding: 2px;
  transition: background-color 0.25s ease;
  display: flex;
  align-items: center;
}
.toggle-pill.on[_ngcontent-ng-c4009517580] {
  background-color: #0f766e;
}
.toggle-thumb[_ngcontent-ng-c4009517580] {
  width: 16px;
  height: 16px;
  background-color: #ffffff;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  transition: transform 0.25s ease;
}
.toggle-pill.on[_ngcontent-ng-c4009517580]   .toggle-thumb[_ngcontent-ng-c4009517580] {
  transform: translateX(16px);
}
.notif-filters-bar[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  overflow-x: auto;
  scrollbar-width: thin;
}
.filter-pill[_ngcontent-ng-c4009517580] {
  border: 1px solid #e2e8f0;
  background: #ffffff;
  color: #64748b;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s ease;
}
.filter-pill[_ngcontent-ng-c4009517580]:hover {
  background: #f1f5f9;
  color: #334155;
}
.filter-pill.active[_ngcontent-ng-c4009517580] {
  background: #0f766e;
  color: #ffffff;
  border-color: #0f766e;
  box-shadow: 0 1px 4px rgba(15, 118, 110, 0.25);
}
.notif-actions-bar[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px;
  border-bottom: 1px solid #f1f5f9;
  background: #ffffff;
}
.notif-action-btn[_ngcontent-ng-c4009517580] {
  background: none;
  border: none;
  color: #0f766e;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}
.notif-action-btn[_ngcontent-ng-c4009517580]:hover:not(:disabled) {
  color: #115e59;
  text-decoration: underline;
}
.notif-action-btn[_ngcontent-ng-c4009517580]:disabled {
  color: #cbd5e1;
  cursor: not-allowed;
}
.notif-clear-btn[_ngcontent-ng-c4009517580] {
  background: none;
  border: none;
  color: #94a3b8;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}
.notif-clear-btn[_ngcontent-ng-c4009517580]:hover {
  color: #ef4444;
}
.notif-dropdown-body[_ngcontent-ng-c4009517580] {
  max-height: 320px;
  overflow-y: auto;
  padding: 8px;
}
.notif-card[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  background: #ffffff;
  margin-bottom: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  border-left: 3px solid transparent;
}
.notif-card[_ngcontent-ng-c4009517580]:hover {
  background: #f8fafc;
}
.notif-card.unread[_ngcontent-ng-c4009517580] {
  background: #f0fdf4;
  border-left-color: #0f766e;
}
.notif-card.maintenance-card[_ngcontent-ng-c4009517580] {
  border-left-color: #ea580c !important;
  background: #fffbf5;
}
.notif-card-icon[_ngcontent-ng-c4009517580] {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.notif-card-icon.maintenance[_ngcontent-ng-c4009517580] {
  background: #ffedd5;
  color: #ea580c;
}
.notif-card-icon.booking[_ngcontent-ng-c4009517580], 
.notif-card-icon.appointment[_ngcontent-ng-c4009517580] {
  background: #ccfbf1;
  color: #0f766e;
}
.notif-card-icon.cancellation[_ngcontent-ng-c4009517580] {
  background: #ffe4e6;
  color: #e11d48;
}
.notif-card-icon.reschedule[_ngcontent-ng-c4009517580] {
  background: #ede9fe;
  color: #7c3aed;
}
.notif-card-icon.broadcast[_ngcontent-ng-c4009517580] {
  background: #fef3c7;
  color: #d97706;
}
.notif-card-icon.reminder[_ngcontent-ng-c4009517580] {
  background: #fef08a;
  color: #ca8a04;
}
.notif-card-icon.system[_ngcontent-ng-c4009517580] {
  background: #e0f2fe;
  color: #0284c7;
}
.card-icon[_ngcontent-ng-c4009517580] {
  width: 18px;
  height: 18px;
}
.notif-card-info[_ngcontent-ng-c4009517580] {
  flex: 1;
  min-width: 0;
}
.notif-card-top[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 4px;
}
.notif-card-title[_ngcontent-ng-c4009517580] {
  font-size: 13px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.4;
  word-break: break-word;
  white-space: normal;
}
.notif-card-time[_ngcontent-ng-c4009517580] {
  font-size: 11px;
  color: #94a3b8;
  white-space: nowrap;
  flex-shrink: 0;
  margin-top: 1px;
}
.notif-card-msg[_ngcontent-ng-c4009517580] {
  font-size: 12.5px;
  color: #475569;
  line-height: 1.5;
  margin: 0;
  display: block;
  word-break: break-word;
}
.notif-card-tag-row[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 5px;
}
.type-tag[_ngcontent-ng-c4009517580] {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.3px;
  padding: 2px 8px;
  border-radius: 6px;
}
.type-tag.maintenance[_ngcontent-ng-c4009517580] {
  background: #ffedd5;
  color: #c2410c;
}
.type-tag.booking[_ngcontent-ng-c4009517580], 
.type-tag.appointment[_ngcontent-ng-c4009517580] {
  background: #ccfbf1;
  color: #0f766e;
}
.type-tag.cancellation[_ngcontent-ng-c4009517580] {
  background: #ffe4e6;
  color: #be123c;
}
.type-tag.reschedule[_ngcontent-ng-c4009517580] {
  background: #ede9fe;
  color: #6d28d9;
}
.type-tag.broadcast[_ngcontent-ng-c4009517580] {
  background: #fef3c7;
  color: #b45309;
}
.type-tag.reminder[_ngcontent-ng-c4009517580] {
  background: #fef08a;
  color: #854d0e;
}
.type-tag.system[_ngcontent-ng-c4009517580] {
  background: #e0f2fe;
  color: #0369a1;
}
.unread-dot[_ngcontent-ng-c4009517580] {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #0f766e;
  box-shadow: 0 0 0 2px rgba(15, 118, 110, 0.2);
}
.notif-dismiss-btn[_ngcontent-ng-c4009517580] {
  background: none;
  border: none;
  color: #cbd5e1;
  font-size: 16px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: color 0.2s;
}
.notif-dismiss-btn[_ngcontent-ng-c4009517580]:hover {
  color: #ef4444;
}
.notif-empty-state[_ngcontent-ng-c4009517580] {
  text-align: center;
  padding: 24px 16px;
}
.empty-icon-wrap[_ngcontent-ng-c4009517580] {
  width: 44px;
  height: 44px;
  background: #f1f5f9;
  color: #94a3b8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 10px;
}
.empty-icon[_ngcontent-ng-c4009517580] {
  width: 22px;
  height: 22px;
}
.empty-title[_ngcontent-ng-c4009517580] {
  font-weight: 700;
  font-size: 14px;
  color: #334155;
  margin: 0 0 4px;
}
.empty-desc[_ngcontent-ng-c4009517580] {
  font-size: 12px;
  color: #64748b;
  margin: 0 0 12px;
}
.enable-notif-btn[_ngcontent-ng-c4009517580] {
  background: #0f766e;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.enable-notif-btn[_ngcontent-ng-c4009517580]:hover {
  background: #115e59;
}
.notif-mobile-row[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
}
.mobile-notif-left[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  gap: 12px;
}
.dark[_nghost-ng-c4009517580]   .notif-toggle-btn[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-toggle-btn[_ngcontent-ng-c4009517580] {
  background: rgba(45, 212, 191, 0.1) !important;
  border-color: rgba(45, 212, 191, 0.25) !important;
  color: #2dd4bf !important;
}
.dark[_nghost-ng-c4009517580]   .notif-toggle-btn[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .notif-toggle-btn[_ngcontent-ng-c4009517580]:hover, 
.dark[_nghost-ng-c4009517580]   .notif-toggle-btn.active[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-toggle-btn.active[_ngcontent-ng-c4009517580] {
  background: rgba(45, 212, 191, 0.2) !important;
  border-color: #2dd4bf !important;
  color: #ffffff !important;
}
.dark[_nghost-ng-c4009517580]   .notif-badge[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-badge[_ngcontent-ng-c4009517580] {
  border-color: #0B191E;
}
.dark[_nghost-ng-c4009517580]   .notif-dropdown[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-dropdown[_ngcontent-ng-c4009517580] {
  background: #132329;
  border-color: rgba(45, 212, 191, 0.2);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}
.dark[_nghost-ng-c4009517580]   .notif-dropdown-header[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-dropdown-header[_ngcontent-ng-c4009517580] {
  background: #0f1c21;
  border-bottom-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c4009517580]   .title-text[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .title-text[_ngcontent-ng-c4009517580] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c4009517580]   .unread-pill[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .unread-pill[_ngcontent-ng-c4009517580] {
  background: rgba(45, 212, 191, 0.2);
  color: #2dd4bf;
}
.dark[_nghost-ng-c4009517580]   .switch-label[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .switch-label[_ngcontent-ng-c4009517580] {
  color: #94a3b8;
}
.dark[_nghost-ng-c4009517580]   .toggle-pill[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .toggle-pill[_ngcontent-ng-c4009517580] {
  background-color: #334155;
}
.dark[_nghost-ng-c4009517580]   .toggle-pill.on[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .toggle-pill.on[_ngcontent-ng-c4009517580] {
  background-color: #2dd4bf;
}
.dark[_nghost-ng-c4009517580]   .toggle-pill.on[_ngcontent-ng-c4009517580]   .toggle-thumb[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .toggle-pill.on[_ngcontent-ng-c4009517580]   .toggle-thumb[_ngcontent-ng-c4009517580] {
  background-color: #0f1c21;
}
.dark[_nghost-ng-c4009517580]   .notif-actions-bar[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-actions-bar[_ngcontent-ng-c4009517580] {
  background: #132329;
  border-bottom-color: rgba(45, 212, 191, 0.1);
}
.dark[_nghost-ng-c4009517580]   .notif-action-btn[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-action-btn[_ngcontent-ng-c4009517580] {
  color: #2dd4bf;
}
.dark[_nghost-ng-c4009517580]   .notif-card[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-card[_ngcontent-ng-c4009517580] {
  background: #192c33;
}
.dark[_nghost-ng-c4009517580]   .notif-card[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .notif-card[_ngcontent-ng-c4009517580]:hover {
  background: #1f353e;
}
.dark[_nghost-ng-c4009517580]   .notif-card.unread[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-card.unread[_ngcontent-ng-c4009517580] {
  background: #143236;
  border-left-color: #2dd4bf;
}
.dark[_nghost-ng-c4009517580]   .notif-card-title[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-card-title[_ngcontent-ng-c4009517580] {
  color: #f8fafc;
}
.dark[_nghost-ng-c4009517580]   .notif-card-msg[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-card-msg[_ngcontent-ng-c4009517580] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c4009517580]   .notif-filters-bar[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-filters-bar[_ngcontent-ng-c4009517580] {
  background: #0f1c21;
  border-bottom-color: rgba(45, 212, 191, 0.15);
}
.dark[_nghost-ng-c4009517580]   .filter-pill[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .filter-pill[_ngcontent-ng-c4009517580] {
  background: #192c33;
  color: #94a3b8;
  border-color: rgba(45, 212, 191, 0.2);
}
.dark[_nghost-ng-c4009517580]   .filter-pill[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .filter-pill[_ngcontent-ng-c4009517580]:hover {
  background: #233b45;
  color: #e2e8f0;
}
.dark[_nghost-ng-c4009517580]   .filter-pill.active[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .filter-pill.active[_ngcontent-ng-c4009517580] {
  background: #2dd4bf;
  color: #0b191e;
  border-color: #2dd4bf;
}
.dark[_nghost-ng-c4009517580]   .notif-clear-btn[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-clear-btn[_ngcontent-ng-c4009517580] {
  color: #94a3b8;
}
.dark[_nghost-ng-c4009517580]   .notif-clear-btn[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .notif-clear-btn[_ngcontent-ng-c4009517580]:hover {
  color: #f87171;
}
.dark[_nghost-ng-c4009517580]   .notif-card.maintenance-card[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .notif-card.maintenance-card[_ngcontent-ng-c4009517580] {
  background: #241a12 !important;
  border-left-color: #fb923c !important;
}
.dark[_nghost-ng-c4009517580]   .empty-icon-wrap[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .empty-icon-wrap[_ngcontent-ng-c4009517580] {
  background: #192c33;
  color: #64748b;
}
.dark[_nghost-ng-c4009517580]   .empty-title[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .empty-title[_ngcontent-ng-c4009517580] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c4009517580]   .empty-desc[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .empty-desc[_ngcontent-ng-c4009517580] {
  color: #94a3b8;
}
.dark[_nghost-ng-c4009517580]   .enable-notif-btn[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .enable-notif-btn[_ngcontent-ng-c4009517580] {
  background: #2dd4bf;
  color: #0B191E;
}
.dark[_nghost-ng-c4009517580]   .enable-notif-btn[_ngcontent-ng-c4009517580]:hover, .dark   [_nghost-ng-c4009517580]   .enable-notif-btn[_ngcontent-ng-c4009517580]:hover {
  background: #14b8a6;
}
.student-toast-container[_ngcontent-ng-c4009517580] {
  position: fixed;
  top: 82px;
  right: 24px;
  z-index: 1050;
  max-width: 380px;
  width: calc(100% - 48px);
  cursor: pointer;
  animation: _ngcontent-ng-c4009517580_toastSlideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes _ngcontent-ng-c4009517580_toastSlideDown {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.student-toast-card[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.95);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12), 0 1px 3px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(15, 118, 110, 0.2);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.student-toast-card[_ngcontent-ng-c4009517580]:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 35px rgba(0, 0, 0, 0.16);
}
.student-toast-card.success[_ngcontent-ng-c4009517580] {
  border-left: 5px solid #10b981;
}
.student-toast-card.warning[_ngcontent-ng-c4009517580] {
  border-left: 5px solid #f59e0b;
}
.student-toast-card.error[_ngcontent-ng-c4009517580] {
  border-left: 5px solid #f43f5e;
}
.student-toast-card.info[_ngcontent-ng-c4009517580] {
  border-left: 5px solid #0f766e;
}
.toast-icon-wrap[_ngcontent-ng-c4009517580] {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: #f1f5f9;
}
.toast-body[_ngcontent-ng-c4009517580] {
  flex: 1;
  min-width: 0;
}
.toast-header-row[_ngcontent-ng-c4009517580] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
}
.toast-title[_ngcontent-ng-c4009517580] {
  font-size: 13.5px;
  font-weight: 700;
  color: #1e293b;
}
.toast-time[_ngcontent-ng-c4009517580] {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  color: #0f766e;
  background: rgba(15, 118, 110, 0.1);
  padding: 1px 6px;
  border-radius: 999px;
}
.toast-desc[_ngcontent-ng-c4009517580] {
  font-size: 12px;
  color: #475569;
  line-height: 1.4;
  margin: 0;
}
.toast-close-btn[_ngcontent-ng-c4009517580] {
  background: none;
  border: none;
  color: #94a3b8;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  padding: 0 4px;
  transition: color 0.2s;
}
.toast-close-btn[_ngcontent-ng-c4009517580]:hover {
  color: #ef4444;
}
.dark[_nghost-ng-c4009517580]   .student-toast-card[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .student-toast-card[_ngcontent-ng-c4009517580] {
  background: rgba(19, 35, 41, 0.95);
  border-color: rgba(45, 212, 191, 0.25);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}
.dark[_nghost-ng-c4009517580]   .toast-title[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .toast-title[_ngcontent-ng-c4009517580] {
  color: #f1f5f9;
}
.dark[_nghost-ng-c4009517580]   .toast-desc[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .toast-desc[_ngcontent-ng-c4009517580] {
  color: #cbd5e1;
}
.dark[_nghost-ng-c4009517580]   .toast-icon-wrap[_ngcontent-ng-c4009517580], .dark   [_nghost-ng-c4009517580]   .toast-icon-wrap[_ngcontent-ng-c4009517580] {
  background: #192c33;
}
@media (max-width: 1024px) {
  .user-name[_ngcontent-ng-c4009517580], 
   .btn-label[_ngcontent-ng-c4009517580] {
    display: none;
  }
  .theme-toggle-btn[_ngcontent-ng-c4009517580], 
   .logout-btn[_ngcontent-ng-c4009517580] {
    padding: 8px;
  }
}
@media (max-width: 768px) {
  .desktop-nav[_ngcontent-ng-c4009517580] {
    display: none;
  }
  .hamburger-btn[_ngcontent-ng-c4009517580], 
   .mobile-toggle-btn[_ngcontent-ng-c4009517580] {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
  }
  .mobile-drawer[_ngcontent-ng-c4009517580], 
   .mobile-menu[_ngcontent-ng-c4009517580] {
    display: block;
  }
  .notif-dropdown[_ngcontent-ng-c4009517580] {
    width: 300px;
    right: -40px;
  }
}
/*# sourceMappingURL=/navbar-student.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],["focus"]);</script>
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-student-appointments _nghost-ng-c2489407050="" ngh="1"><div _ngcontent-ng-c2489407050="" class="min-h-screen relative overflow-x-hidden font-sans text-slate-800 dark:text-slate-100 flex flex-col student-dashboard-bg"><div _ngcontent-ng-c2489407050="" class="fixed inset-0 z-0 pointer-events-none opacity-[0.15] dark:opacity-30"><div _ngcontent-ng-c2489407050="" class="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-teal-400/80 rounded-full blur-[120px]"></div><div _ngcontent-ng-c2489407050="" class="absolute top-[40%] -right-[10%] w-[500px] h-[500px] bg-cyan-400/60 rounded-full blur-[120px]"></div><div _ngcontent-ng-c2489407050="" class="absolute -bottom-[10%] -left-[10%] w-[600px] h-[600px] bg-emerald-400/60 rounded-full blur-[120px]"></div></div><div _ngcontent-ng-c2489407050="" class="relative z-10 flex flex-col min-h-screen"><app-navbar-student _ngcontent-ng-c2489407050="" _nghost-ng-c4009517580="" ngh="0"><header _ngcontent-ng-c4009517580="" class="student-navbar"><div _ngcontent-ng-c4009517580="" class="navbar-container"><div _ngcontent-ng-c4009517580="" class="brand-section"><div _ngcontent-ng-c4009517580="" class="brand-icon">AL</div><div _ngcontent-ng-c4009517580="" class="brand-text"><span _ngcontent-ng-c4009517580="" class="brand-title">ALCAS</span><span _ngcontent-ng-c4009517580="" class="role-badge student">Student</span></div></div><nav _ngcontent-ng-c4009517580="" class="desktop-nav"><a _ngcontent-ng-c4009517580="" routerlink="/student" routerlinkactive="active" class="nav-item" href="/student" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c4009517580="">My Schedule</span></a><a _ngcontent-ng-c4009517580="" routerlink="/student/book" routerlinkactive="active" class="nav-item" href="/student/book" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg><span _ngcontent-ng-c4009517580="">Book Session</span></a><a _ngcontent-ng-c4009517580="" routerlink="/student/history" routerlinkactive="active" class="nav-item active" href="/student/history" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><span _ngcontent-ng-c4009517580="">My Appointment</span></a><a _ngcontent-ng-c4009517580="" routerlink="/student/profile" routerlinkactive="active" class="nav-item" href="/student/profile" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon setting-gear-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg><span _ngcontent-ng-c4009517580="">Settings</span></a></nav><div _ngcontent-ng-c4009517580="" class="controls-section"><div _ngcontent-ng-c4009517580="" class="notif-wrapper"><button _ngcontent-ng-c4009517580="" title="Notifications" aria-label="Notifications" class="notif-toggle-btn" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="control-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><!--container--><!--container--></button><!--container--></div><button _ngcontent-ng-c4009517580="" title="Toggle Dark/Light Mode" aria-label="Toggle Dark/Light Mode" class="theme-toggle-btn" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="control-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><!--ng-container--><!--container--><!--container--></button><button _ngcontent-ng-c4009517580="" title="Sign Out" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="control-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c4009517580="" class="btn-label">Sign Out</span></button><button _ngcontent-ng-c4009517580="" title="Menu" class="mobile-toggle-btn" jsaction="click:;"><svg _ngcontent-ng-c4009517580="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="control-icon"><path _ngcontent-ng-c4009517580="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path><!--container--><!--container--></svg></button></div></div><!--container--></header><!--container--></app-navbar-student><main _ngcontent-ng-c2489407050="" class="max-w-5xl mx-auto w-full p-6 md:p-10 flex-1 box-border"><div _ngcontent-ng-c2489407050="" class="flex flex-col items-center mb-10 text-center"><h1 _ngcontent-ng-c2489407050="" class="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-slate-900 via-teal-900 to-teal-700 dark:from-white dark:via-white dark:to-cyan-200 bg-clip-text text-transparent tracking-tight mb-3"> Consultation Sessions</h1><p _ngcontent-ng-c2489407050="" class="text-slate-500 dark:text-slate-400 text-sm font-medium mb-6">Manage your scheduled appointments and review lecturer updates</p><div _ngcontent-ng-c2489407050="" class="flex flex-wrap items-center justify-center p-1.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-teal-900/40 rounded-2xl shadow-sm gap-1.5"><button _ngcontent-ng-c2489407050="" class="px-5 sm:px-6 py-2.5 rounded-xl transition-all duration-200 min-w-[130px] sm:min-w-[150px] text-center text-sm flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md font-extrabold" jsaction="click:;"><svg _ngcontent-ng-c2489407050="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4"><path _ngcontent-ng-c2489407050="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Pending Sessions <!--container--></button><button _ngcontent-ng-c2489407050="" class="px-5 sm:px-6 py-2.5 rounded-xl transition-all duration-200 min-w-[160px] sm:min-w-[185px] text-center text-sm flex items-center justify-center gap-2 cursor-pointer text-slate-600 hover:text-slate-900 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-800/60" jsaction="click:;"><svg _ngcontent-ng-c2489407050="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4"><path _ngcontent-ng-c2489407050="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> Confirmed Sessions <!--container--></button><button _ngcontent-ng-c2489407050="" class="px-5 sm:px-6 py-2.5 rounded-xl transition-all duration-200 min-w-[130px] sm:min-w-[145px] text-center text-sm flex items-center justify-center gap-2 cursor-pointer text-slate-600 hover:text-slate-900 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-slate-800/60" jsaction="click:;"><svg _ngcontent-ng-c2489407050="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4"><path _ngcontent-ng-c2489407050="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> History <!--container--></button></div></div><div _ngcontent-ng-c2489407050="" class="space-y-4"><div _ngcontent-ng-c2489407050="" class="flex flex-wrap items-center justify-between gap-3 mb-6 p-3.5 bg-white dark:bg-[#071317] border border-slate-200/80 dark:border-teal-900/40 rounded-2xl shadow-sm"><div _ngcontent-ng-c2489407050="" class="flex items-center gap-2"><svg _ngcontent-ng-c2489407050="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4 text-slate-500 dark:text-slate-400"><path _ngcontent-ng-c2489407050="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg><span _ngcontent-ng-c2489407050="" class="text-xs font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">Filter Pending:</span></div><div _ngcontent-ng-c2489407050="" class="flex flex-wrap items-center gap-2"><button _ngcontent-ng-c2489407050="" type="button" class="px-3.5 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer bg-amber-600 text-white shadow-sm font-extrabold" jsaction="click:;"> All Pending <span _ngcontent-ng-c2489407050="" class="px-1.5 py-0.2 text-[10px] rounded-md bg-white/20 dark:bg-black/20 font-black"> 0 </span></button><button _ngcontent-ng-c2489407050="" type="button" class="px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer bg-amber-100 text-amber-600 hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300 font-bold" jsaction="click:;"> Pending <span _ngcontent-ng-c2489407050="" class="px-1.5 py-0.2 text-[10px] rounded-md font-bold bg-amber-200/80 text-amber-700 dark:bg-white/10"> 0 </span></button><button _ngcontent-ng-c2489407050="" type="button" class="px-3 py-1.5 rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer bg-teal-100 text-teal-600 hover:bg-teal-200 dark:bg-teal-950/60 dark:text-teal-300 font-bold" jsaction="click:;"> Reschedule Proposed <!--container--></button></div></div><div _ngcontent-ng-c2489407050="" class="text-center py-16 px-4 bg-white dark:bg-[#071317] rounded-3xl border border-dashed border-amber-200 dark:border-amber-900/30"><div _ngcontent-ng-c2489407050="" class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 flex items-center justify-center"><svg _ngcontent-ng-c2489407050="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-8 h-8"><path _ngcontent-ng-c2489407050="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><h3 _ngcontent-ng-c2489407050="" class="text-lg font-bold text-slate-700 dark:text-slate-300">No Pending Appointments</h3><p _ngcontent-ng-c2489407050="" class="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto"> You don't have any pending requests awaiting lecturer confirmation. Any new consultation you book will appear here. </p><a _ngcontent-ng-c2489407050="" routerlink="/student/book" class="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold shadow-sm transition-all cursor-pointer"><svg _ngcontent-ng-c2489407050="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="w-4 h-4"><path _ngcontent-ng-c2489407050="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg> Book a Consultation </a></div><!--container--><!--container--></div><!--container--><!--container--><!--container--></main></div></div><!--container--><!--container--></app-student-appointments><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"37":"t23","38":"t24","39":"t25","41":"t26","42":"t27","50":"t28","51":"t29","52":"t30","53":"t31"},"c":{"37":[],"38":[],"39":[],"41":[{"i":"t26","r":2,"e":{"0":1}}],"42":[],"50":[{"i":"t28","r":1}],"51":[],"52":[],"53":[]}},{"t":{"18":"t32","23":"t33","28":"t34","29":"t35","30":"t39","31":"t40","32":"t41","33":"t42"},"c":{"18":[],"23":[],"28":[],"29":[{"i":"t35","r":1,"t":{"18":"t36","19":"t37","20":"t38"},"c":{"18":[],"19":[{"i":"t37","r":1}],"20":[]}}],"30":[],"31":[],"32":[],"33":[]}},{"c":{"0":[{"i":"c2489407050","r":1}]}}]}</script></body></html>`;