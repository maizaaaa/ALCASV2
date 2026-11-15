export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.lecturer-layout[_ngcontent-ng-c4049699292] {
  display: flex;
  min-height: 100vh;
  font-family: "Plus Jakarta Sans", sans-serif;
  position: relative;
  overflow-x: hidden;
  max-width: 100vw;
}
.main-content[_ngcontent-ng-c4049699292] {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  min-width: 0;
  position: relative;
}
.dashboard-wrapper[_ngcontent-ng-c4049699292] {
  padding: 32px 40px;
  min-height: 100vh;
  font-family: "Plus Jakarta Sans", sans-serif;
  color: #1f2937;
  position: relative;
  z-index: 1;
  max-width: 1600px;
  margin: 0 auto;
}
.flex-between[_ngcontent-ng-c4049699292] {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 32px;
}
.page-title[_ngcontent-ng-c4049699292] {
  font-size: 32px;
  font-weight: 800;
  background:
    linear-gradient(
      135deg,
      #0B191E 0%,
      #0F766E 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  letter-spacing: -0.8px;
  margin: 0 0 6px 0;
}
.page-subtitle[_ngcontent-ng-c4049699292] {
  color: #475569;
  margin: 0;
  font-size: 15px;
  font-weight: 500;
}
.profile-layout[_ngcontent-ng-c4049699292] {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 28px;
  align-items: start;
}
.content-card[_ngcontent-ng-c4049699292] {
  background: rgba(255, 255, 255, 0.88);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(15, 118, 110, 0.05);
}
.mt-24[_ngcontent-ng-c4049699292] {
  margin-top: 24px;
}
.text-center[_ngcontent-ng-c4049699292] {
  text-align: center;
}
.avatar-container[_ngcontent-ng-c4049699292] {
  position: relative;
  width: 104px;
  height: 104px;
  margin: 0 auto 18px auto;
  cursor: pointer;
  border-radius: 50%;
}
.avatar-large[_ngcontent-ng-c4049699292] {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 4px solid white;
  box-shadow: 0 8px 20px rgba(15, 118, 110, 0.15);
  transition: all 0.3s ease;
  box-sizing: border-box;
}
.avatar-large.image[_ngcontent-ng-c4049699292] {
  object-fit: cover;
}
.avatar-large.initials[_ngcontent-ng-c4049699292] {
  background:
    linear-gradient(
      135deg,
      rgba(15, 118, 110, 0.15),
      rgba(20, 184, 166, 0.25));
  color: #0F766E;
  font-size: 38px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(15, 118, 110, 0.3);
}
.avatar-overlay[_ngcontent-ng-c4049699292] {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(11, 25, 30, 0.7);
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgb(148, 54, 54);
  opacity: 0;
  transition: all 0.25s ease;
}
.avatar-overlay[_ngcontent-ng-c4049699292]   svg[_ngcontent-ng-c4049699292] {
  width: 30px;
  height: 30px;
  color: #2dd4bf;
}
.avatar-container[_ngcontent-ng-c4049699292]:hover   .avatar-overlay[_ngcontent-ng-c4049699292] {
  opacity: 1;
}
.profile-name[_ngcontent-ng-c4049699292] {
  margin: 0 0 4px 0;
  font-size: 22px;
  font-weight: 800;
  color: #0B191E;
}
.profile-id[_ngcontent-ng-c4049699292] {
  font-family: monospace;
  color: #64748b;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 14px;
}
.dept-badge[_ngcontent-ng-c4049699292] {
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: #059669;
  padding: 5px 14px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 800;
  display: inline-block;
  width: fit-content;
  align-self: center;
}
.role-badge.lecturer[_ngcontent-ng-c4049699292] {
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: #059669;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  display: inline-block;
  width: fit-content;
  align-self: flex-start;
}
.divider[_ngcontent-ng-c4049699292] {
  height: 1px;
  background-color: rgba(226, 232, 240, 0.8);
  margin: 24px 0;
}
.quick-stats[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
}
.q-stat[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.q-label[_ngcontent-ng-c4049699292] {
  font-size: 11px;
  font-weight: 800;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.q-value[_ngcontent-ng-c4049699292] {
  font-size: 14px;
  font-weight: 700;
  color: #0B191E;
}
.text-blue[_ngcontent-ng-c4049699292] {
  color: #0B191E;
}
.card-header[_ngcontent-ng-c4049699292] {
  margin-bottom: 24px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  padding-bottom: 16px;
}
.card-header[_ngcontent-ng-c4049699292]   h3[_ngcontent-ng-c4049699292] {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: 800;
  color: #0B191E;
}
.card-header[_ngcontent-ng-c4049699292]   p[_ngcontent-ng-c4049699292] {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}
.form-row[_ngcontent-ng-c4049699292] {
  display: flex;
  width: 100%;
}
.gap-4[_ngcontent-ng-c4049699292] {
  gap: 16px;
}
.flex-1[_ngcontent-ng-c4049699292] {
  flex: 1;
}
.form-group[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 18px;
}
.form-group[_ngcontent-ng-c4049699292]   label[_ngcontent-ng-c4049699292] {
  font-size: 12px;
  font-weight: 800;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.modern-input[_ngcontent-ng-c4049699292], 
.modern-textarea[_ngcontent-ng-c4049699292] {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  font-size: 14px;
  color: #0B191E;
  outline: none;
  transition: all 0.25s ease;
  box-sizing: border-box;
  background: white;
  font-family: inherit;
  font-weight: 600;
}
.modern-input[_ngcontent-ng-c4049699292]:focus, 
.modern-textarea[_ngcontent-ng-c4049699292]:focus {
  border-color: #0F766E;
  box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.15);
}
.modern-textarea[_ngcontent-ng-c4049699292] {
  resize: vertical;
  min-height: 90px;
}
.bg-gray[_ngcontent-ng-c4049699292] {
  background-color: #f1f5f9;
  color: #64748b;
  cursor: not-allowed;
}
.text-teal[_ngcontent-ng-c4049699292] {
  color: #0B191E;
}
.text-amber[_ngcontent-ng-c4049699292] {
  color: #d97706;
}
.stat-pills-grid[_ngcontent-ng-c4049699292] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-top: 10px;
}
.stat-pill[_ngcontent-ng-c4049699292] {
  border-radius: 12px;
  padding: 12px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  transition: all 0.25s ease;
}
.stat-pill.pill-emerald[_ngcontent-ng-c4049699292] {
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.25);
}
.stat-pill.pill-emerald[_ngcontent-ng-c4049699292]   .stat-number[_ngcontent-ng-c4049699292] {
  color: #059669;
}
.stat-pill.pill-emerald[_ngcontent-ng-c4049699292]   .stat-title[_ngcontent-ng-c4049699292] {
  color: #047857;
}
.stat-pill.pill-amber[_ngcontent-ng-c4049699292] {
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.25);
}
.stat-pill.pill-amber[_ngcontent-ng-c4049699292]   .stat-number[_ngcontent-ng-c4049699292] {
  color: #d97706;
}
.stat-pill.pill-amber[_ngcontent-ng-c4049699292]   .stat-title[_ngcontent-ng-c4049699292] {
  color: #b45309;
}
.stat-pill.pill-blue[_ngcontent-ng-c4049699292] {
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.25);
}
.stat-pill.pill-blue[_ngcontent-ng-c4049699292]   .stat-number[_ngcontent-ng-c4049699292] {
  color: #2563eb;
}
.stat-pill.pill-blue[_ngcontent-ng-c4049699292]   .stat-title[_ngcontent-ng-c4049699292] {
  color: #1d4ed8;
}
.stat-number[_ngcontent-ng-c4049699292] {
  font-size: 16px;
  font-weight: 800;
}
.stat-title[_ngcontent-ng-c4049699292] {
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.preference-list[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.pref-item[_ngcontent-ng-c4049699292] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: rgba(248, 250, 252, 0.8);
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s ease;
}
.pref-item[_ngcontent-ng-c4049699292]:hover {
  background: rgba(240, 253, 250, 0.8);
  border-color: rgba(15, 118, 110, 0.3);
}
.pref-text[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.pref-title[_ngcontent-ng-c4049699292] {
  font-size: 14px;
  font-weight: 700;
  color: #0B191E;
}
.pref-desc[_ngcontent-ng-c4049699292] {
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
}
.profile-nav-card[_ngcontent-ng-c4049699292] {
  background: rgba(255, 255, 255, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  padding: 8px;
  border-radius: 16px;
  margin-bottom: 24px;
  border: 1px solid rgba(255, 255, 255, 1);
  box-shadow: 0 10px 30px -10px rgba(15, 118, 110, 0.05);
}
.profile-tabs[_ngcontent-ng-c4049699292] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  width: 100%;
}
.profile-tab-btn[_ngcontent-ng-c4049699292] {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  background: transparent;
  border: 1px solid transparent;
  padding: 12px 16px;
  border-radius: 10px;
  color: #64748b;
  font-weight: 700;
  font-size: 13.5px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: inherit;
  width: 100%;
  box-sizing: border-box;
}
.profile-tab-btn[_ngcontent-ng-c4049699292]:hover {
  background: rgba(15, 118, 110, 0.08);
  color: #0F766E;
}
.profile-tab-btn.active[_ngcontent-ng-c4049699292] {
  background: rgba(15, 118, 110, 0.12);
  color: #0F766E;
  border-color: rgba(15, 118, 110, 0.2);
  box-shadow: 0 2px 8px rgba(15, 118, 110, 0.1);
}
.toggle-checkbox[_ngcontent-ng-c4049699292] {
  width: 20px;
  height: 20px;
  accent-color: #0F766E;
  cursor: pointer;
}
.form-actions[_ngcontent-ng-c4049699292] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 28px;
}
.form-actions.right[_ngcontent-ng-c4049699292] {
  justify-content: flex-end;
}
.btn-solid-blue[_ngcontent-ng-c4049699292] {
  background:
    linear-gradient(
      135deg,
      #0F766E 0%,
      #115e59 100%);
  color: white;
  border: none;
  height: 42px;
  padding: 0 24px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: inherit;
  box-shadow: 0 4px 12px rgba(15, 118, 110, 0.25);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.btn-solid-blue[_ngcontent-ng-c4049699292]:hover {
  background:
    linear-gradient(
      135deg,
      #115e59 0%,
      #042f2e 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(15, 118, 110, 0.35);
}
.btn-solid-dark[_ngcontent-ng-c4049699292] {
  background-color: #0B191E;
  color: white;
  border: none;
  height: 42px;
  padding: 0 24px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: inherit;
  box-shadow: 0 4px 12px rgba(11, 25, 30, 0.2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.btn-solid-dark[_ngcontent-ng-c4049699292]:hover {
  background-color: #162a32;
  transform: translateY(-2px);
}
.btn-outline-gray[_ngcontent-ng-c4049699292] {
  background: transparent;
  color: #475569;
  border: 1.5px solid #cbd5e1;
  height: 42px;
  padding: 0 24px;
  border-radius: 10px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.btn-outline-gray[_ngcontent-ng-c4049699292]:hover {
  background: rgba(15, 118, 110, 0.08);
  border-color: #0F766E;
  color: #0F766E;
}
html.dark[_ngcontent-ng-c4049699292]   .content-card[_ngcontent-ng-c4049699292] {
  background: rgba(5, 20, 25, 0.65) !important;
  border: 1px solid rgba(45, 212, 191, 0.18) !important;
  -webkit-backdrop-filter: blur(16px) !important;
  backdrop-filter: blur(16px) !important;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .profile-name[_ngcontent-ng-c4049699292] {
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .profile-id[_ngcontent-ng-c4049699292] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .dept-badge[_ngcontent-ng-c4049699292] {
  background: rgba(45, 212, 191, 0.15) !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
  color: #2dd4bf !important;
}
html.dark[_ngcontent-ng-c4049699292]   .divider[_ngcontent-ng-c4049699292] {
  background-color: rgba(45, 212, 191, 0.15) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .q-label[_ngcontent-ng-c4049699292] {
  color: #2dd4bf !important;
}
html.dark[_ngcontent-ng-c4049699292]   .q-value[_ngcontent-ng-c4049699292] {
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .text-blue[_ngcontent-ng-c4049699292] {
  color: #2dd4bf !important;
}
html.dark[_ngcontent-ng-c4049699292]   .card-header[_ngcontent-ng-c4049699292] {
  border-bottom-color: rgba(45, 212, 191, 0.15) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .card-header[_ngcontent-ng-c4049699292]   h3[_ngcontent-ng-c4049699292] {
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .card-header[_ngcontent-ng-c4049699292]   p[_ngcontent-ng-c4049699292] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .form-group[_ngcontent-ng-c4049699292]   label[_ngcontent-ng-c4049699292] {
  color: #2dd4bf !important;
}
html.dark[_ngcontent-ng-c4049699292]   .modern-input[_ngcontent-ng-c4049699292], 
html.dark[_ngcontent-ng-c4049699292]   .modern-textarea[_ngcontent-ng-c4049699292] {
  background-color: #051419 !important;
  border: 1.5px solid rgba(45, 212, 191, 0.25) !important;
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .modern-input[_ngcontent-ng-c4049699292]::placeholder, 
html.dark[_ngcontent-ng-c4049699292]   .modern-textarea[_ngcontent-ng-c4049699292]::placeholder {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .modern-input[_ngcontent-ng-c4049699292]:focus, 
html.dark[_ngcontent-ng-c4049699292]   .modern-textarea[_ngcontent-ng-c4049699292]:focus {
  border-color: #2dd4bf !important;
  box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.2) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .bg-gray[_ngcontent-ng-c4049699292] {
  background-color: rgba(5, 20, 25, 0.8) !important;
  color: #64748b !important;
  border-color: rgba(45, 212, 191, 0.15) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-solid-blue[_ngcontent-ng-c4049699292] {
  background:
    linear-gradient(
      135deg,
      #0F766E 0%,
      #115e59 100%) !important;
  color: #ffffff !important;
  border: 1px solid #2dd4bf !important;
  box-shadow: 0 4px 14px rgba(15, 118, 110, 0.4) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-solid-blue[_ngcontent-ng-c4049699292]:hover {
  background:
    linear-gradient(
      135deg,
      #115e59 0%,
      #042f2e 100%) !important;
  box-shadow: 0 8px 20px rgba(45, 212, 191, 0.4) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-solid-dark[_ngcontent-ng-c4049699292] {
  background-color: #2dd4bf !important;
  color: #020a0d !important;
  font-weight: 800 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-solid-dark[_ngcontent-ng-c4049699292]:hover {
  background-color: #14b8a6 !important;
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-outline-gray[_ngcontent-ng-c4049699292] {
  border-color: rgba(45, 212, 191, 0.3) !important;
  color: #cbd5e1 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-outline-gray[_ngcontent-ng-c4049699292]:hover {
  background: rgba(45, 212, 191, 0.15) !important;
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .stat-pill[_ngcontent-ng-c4049699292] {
  background: rgba(45, 212, 191, 0.1) !important;
  border-color: rgba(45, 212, 191, 0.25) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .stat-number[_ngcontent-ng-c4049699292] {
  color: #ffffff !important;
}
html.dark[_ngcontent-ng-c4049699292]   .stat-title[_ngcontent-ng-c4049699292] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .text-teal[_ngcontent-ng-c4049699292] {
  color: #2dd4bf !important;
}
html.dark[_ngcontent-ng-c4049699292]   .text-amber[_ngcontent-ng-c4049699292] {
  color: #fbbf24 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .pref-item[_ngcontent-ng-c4049699292] {
  background: #051419 !important;
  border: 1.5px solid rgba(45, 212, 191, 0.25) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .pref-item[_ngcontent-ng-c4049699292]:hover {
  background: rgba(9, 29, 36, 0.9) !important;
  border-color: rgba(45, 212, 191, 0.4) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .pref-title[_ngcontent-ng-c4049699292] {
  color: #ffffff !important;
  font-weight: 800 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .pref-desc[_ngcontent-ng-c4049699292] {
  color: #cbd5e1 !important;
  font-weight: 500 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .profile-nav-card[_ngcontent-ng-c4049699292] {
  background: rgba(5, 20, 25, 0.5) !important;
  border-color: rgba(45, 212, 191, 0.12) !important;
  -webkit-backdrop-filter: blur(12px) !important;
  backdrop-filter: blur(12px) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .profile-tab-btn[_ngcontent-ng-c4049699292] {
  color: #94a3b8 !important;
}
html.dark[_ngcontent-ng-c4049699292]   .profile-tab-btn[_ngcontent-ng-c4049699292]:hover {
  color: #5eead4 !important;
  background: rgba(45, 212, 191, 0.08) !important;
}
html.dark[_ngcontent-ng-c4049699292]   .profile-tab-btn.active[_ngcontent-ng-c4049699292] {
  background: rgba(15, 118, 110, 0.25) !important;
  color: #5eead4 !important;
  border-color: rgba(45, 212, 191, 0.2) !important;
}
@media (max-width: 1024px) {
  .dashboard-wrapper[_ngcontent-ng-c4049699292] {
    padding: 24px 20px;
  }
  .profile-layout[_ngcontent-ng-c4049699292] {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
@media (max-width: 768px) {
  .dashboard-wrapper[_ngcontent-ng-c4049699292] {
    padding: 16px 12px;
  }
  .page-title[_ngcontent-ng-c4049699292] {
    font-size: 24px;
  }
  .page-subtitle[_ngcontent-ng-c4049699292] {
    font-size: 13px;
  }
  .profile-tabs[_ngcontent-ng-c4049699292] {
    grid-template-columns: 1fr;
  }
  .form-row[_ngcontent-ng-c4049699292] {
    flex-direction: column;
    gap: 0;
  }
}
.photo-options-backdrop[_ngcontent-ng-c4049699292] {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(11, 25, 30, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: 16px;
  animation: _ngcontent-ng-c4049699292_photoBackdropFade 0.2s ease-out;
}
.photo-options[_ngcontent-ng-c4049699292] {
  position: relative;
  width: 100%;
  max-width: 380px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 32px 24px 24px;
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 25px 50px -12px rgba(15, 23, 42, 0.22), 0 0 30px rgba(15, 118, 110, 0.12);
  animation: _ngcontent-ng-c4049699292_photoOptionsAppear 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-sizing: border-box;
}
.modal-close-btn[_ngcontent-ng-c4049699292] {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  background: rgba(241, 245, 249, 0.8);
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 0;
}
.modal-close-btn[_ngcontent-ng-c4049699292]:hover {
  background: #e2e8f0;
  color: #0f172a;
  transform: rotate(90deg);
}
.modal-close-btn[_ngcontent-ng-c4049699292]   svg[_ngcontent-ng-c4049699292] {
  width: 18px;
  height: 18px;
}
.photo-modal-header[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 24px;
}
.photo-preview-mini[_ngcontent-ng-c4049699292] {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  margin-bottom: 14px;
}
.mini-avatar-img[_ngcontent-ng-c4049699292] {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #ffffff;
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.15);
  box-sizing: border-box;
}
.mini-avatar-initials[_ngcontent-ng-c4049699292] {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background:
    linear-gradient(
      135deg,
      rgba(15, 118, 110, 0.15),
      rgba(20, 184, 166, 0.25));
  color: #0F766E;
  font-size: 28px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(15, 118, 110, 0.3);
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.15);
  box-sizing: border-box;
}
.photo-modal-header[_ngcontent-ng-c4049699292]   h3[_ngcontent-ng-c4049699292] {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 800;
  color: #0B191E;
  letter-spacing: -0.3px;
}
.photo-modal-sub[_ngcontent-ng-c4049699292] {
  margin: 0;
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}
.photo-modal-actions[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.btn-photo-action[_ngcontent-ng-c4049699292] {
  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
  box-sizing: border-box;
}
.btn-photo-action[_ngcontent-ng-c4049699292]   svg[_ngcontent-ng-c4049699292] {
  width: 18px;
  height: 18px;
  transition: transform 0.2s ease;
}
.btn-upload-photo[_ngcontent-ng-c4049699292] {
  background:
    linear-gradient(
      135deg,
      #0F766E 0%,
      #2dd4bf 100%);
  color: #ffffff;
  border: none;
  box-shadow: 0 6px 16px rgba(15, 118, 110, 0.3);
}
.btn-upload-photo[_ngcontent-ng-c4049699292]:hover {
  background:
    linear-gradient(
      135deg,
      #115e59 0%,
      #0f766e 100%);
  transform: translateY(-2px);
  box-shadow: 0 8px 22px rgba(15, 118, 110, 0.42);
}
.btn-upload-photo[_ngcontent-ng-c4049699292]:hover   svg[_ngcontent-ng-c4049699292] {
  transform: translateY(-2px);
}
.btn-upload-photo[_ngcontent-ng-c4049699292]:active {
  transform: translateY(0);
}
.btn-remove-photo[_ngcontent-ng-c4049699292] {
  background: rgba(225, 29, 72, 0.08);
  border: 1.5px solid rgba(225, 29, 72, 0.2);
  color: #e11d48;
}
.btn-remove-photo[_ngcontent-ng-c4049699292]:hover {
  background: rgba(225, 29, 72, 0.15);
  border-color: rgba(225, 29, 72, 0.35);
  transform: translateY(-1px);
  color: #be123c;
}
.btn-remove-photo[_ngcontent-ng-c4049699292]:hover   svg[_ngcontent-ng-c4049699292] {
  transform: rotate(-10deg) scale(1.1);
}
.btn-cancel-photo[_ngcontent-ng-c4049699292] {
  background: transparent;
  border: 1.5px solid #e2e8f0;
  color: #64748b;
  margin-top: 4px;
}
.btn-cancel-photo[_ngcontent-ng-c4049699292]:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
  color: #1e293b;
}
html.dark[_ngcontent-ng-c4049699292]   .avatar-large[_ngcontent-ng-c4049699292] {
  border-color: #051419;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(45, 212, 191, 0.3);
}
html.dark[_ngcontent-ng-c4049699292]   .avatar-large.initials[_ngcontent-ng-c4049699292] {
  background: rgba(45, 212, 191, 0.15) !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
  color: #2dd4bf !important;
}
html.dark[_ngcontent-ng-c4049699292]   .photo-options-backdrop[_ngcontent-ng-c4049699292] {
  background: rgba(2, 8, 11, 0.75);
}
html.dark[_ngcontent-ng-c4049699292]   .photo-options[_ngcontent-ng-c4049699292] {
  background: rgba(5, 20, 25, 0.92);
  border-color: rgba(45, 212, 191, 0.22);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 35px rgba(45, 212, 191, 0.15);
}
html.dark[_ngcontent-ng-c4049699292]   .modal-close-btn[_ngcontent-ng-c4049699292] {
  background: rgba(15, 30, 36, 0.8);
  color: #94a3b8;
}
html.dark[_ngcontent-ng-c4049699292]   .modal-close-btn[_ngcontent-ng-c4049699292]:hover {
  background: rgba(45, 212, 191, 0.2);
  color: #ffffff;
}
html.dark[_ngcontent-ng-c4049699292]   .photo-modal-header[_ngcontent-ng-c4049699292]   h3[_ngcontent-ng-c4049699292] {
  color: #ffffff;
}
html.dark[_ngcontent-ng-c4049699292]   .photo-modal-sub[_ngcontent-ng-c4049699292] {
  color: #94a3b8;
}
html.dark[_ngcontent-ng-c4049699292]   .mini-avatar-img[_ngcontent-ng-c4049699292] {
  border-color: #051419;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}
html.dark[_ngcontent-ng-c4049699292]   .mini-avatar-initials[_ngcontent-ng-c4049699292] {
  background: rgba(45, 212, 191, 0.15) !important;
  border-color: rgba(45, 212, 191, 0.3) !important;
  color: #2dd4bf !important;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}
html.dark[_ngcontent-ng-c4049699292]   .btn-upload-photo[_ngcontent-ng-c4049699292] {
  background:
    linear-gradient(
      135deg,
      #0F766E 0%,
      #115e59 100%);
  border: 1px solid #2dd4bf;
  box-shadow: 0 6px 18px rgba(15, 118, 110, 0.45);
}
html.dark[_ngcontent-ng-c4049699292]   .btn-upload-photo[_ngcontent-ng-c4049699292]:hover {
  background:
    linear-gradient(
      135deg,
      #115e59 0%,
      #042f2e 100%);
  box-shadow: 0 8px 24px rgba(45, 212, 191, 0.4);
}
html.dark[_ngcontent-ng-c4049699292]   .btn-remove-photo[_ngcontent-ng-c4049699292] {
  background: rgba(225, 29, 72, 0.15);
  border-color: rgba(225, 29, 72, 0.35);
  color: #f43f5e;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-remove-photo[_ngcontent-ng-c4049699292]:hover {
  background: rgba(225, 29, 72, 0.25);
  border-color: rgba(225, 29, 72, 0.5);
  color: #fda4af;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-cancel-photo[_ngcontent-ng-c4049699292] {
  border-color: rgba(45, 212, 191, 0.2);
  color: #cbd5e1;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-cancel-photo[_ngcontent-ng-c4049699292]:hover {
  background: rgba(45, 212, 191, 0.1);
  color: #ffffff;
  border-color: rgba(45, 212, 191, 0.35);
}
@keyframes _ngcontent-ng-c4049699292_photoBackdropFade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes _ngcontent-ng-c4049699292_photoOptionsAppear {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.pref-block-days-container[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px 20px;
  background: rgba(248, 250, 252, 0.85);
  border: 1px solid rgba(226, 232, 240, 0.8);
  border-radius: 14px;
  transition: all 0.25s ease;
}
.pref-block-days-container[_ngcontent-ng-c4049699292]:hover {
  border-color: rgba(15, 118, 110, 0.3);
}
.pref-header-block[_ngcontent-ng-c4049699292] {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 12px;
}
.preset-pill-group[_ngcontent-ng-c4049699292] {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.preset-pill[_ngcontent-ng-c4049699292] {
  padding: 6px 14px;
  font-size: 11px;
  font-weight: 700;
  border-radius: 20px;
  border: 1px solid rgba(203, 213, 225, 0.8);
  background: #ffffff;
  color: #475569;
  cursor: pointer;
  transition: all 0.2s ease;
}
.preset-pill[_ngcontent-ng-c4049699292]:hover {
  background: rgba(240, 253, 250, 0.9);
  border-color: #0F766E;
  color: #0F766E;
}
.preset-pill.active[_ngcontent-ng-c4049699292] {
  background: #0F766E;
  border-color: #0F766E;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(15, 118, 110, 0.25);
}
.blocked-days-grid[_ngcontent-ng-c4049699292] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
@media (max-width: 640px) {
  .blocked-days-grid[_ngcontent-ng-c4049699292] {
    grid-template-columns: 1fr;
  }
}
.day-select-box[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  padding: 14px;
  border-radius: 12px;
  background: #ffffff;
  border: 1.5px solid rgba(226, 232, 240, 0.9);
  cursor: pointer;
  transition: all 0.2s ease;
  -webkit-user-select: none;
  user-select: none;
}
.day-select-box[_ngcontent-ng-c4049699292]:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}
.day-select-box.blocked[_ngcontent-ng-c4049699292] {
  background: rgba(254, 242, 242, 0.7);
  border-color: rgba(239, 68, 68, 0.5);
}
.day-select-box[_ngcontent-ng-c4049699292]:not(.blocked) {
  background: rgba(240, 253, 250, 0.55);
  border-color: rgba(15, 118, 110, 0.35);
}
.day-box-header[_ngcontent-ng-c4049699292] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.day-abbr[_ngcontent-ng-c4049699292] {
  font-size: 11px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 6px;
  background: #f1f5f9;
  color: #475569;
  letter-spacing: 0.5px;
}
.day-select-box.blocked[_ngcontent-ng-c4049699292]   .day-abbr[_ngcontent-ng-c4049699292] {
  background: #fee2e2;
  color: #b91c1c;
}
.day-select-box[_ngcontent-ng-c4049699292]:not(.blocked)   .day-abbr[_ngcontent-ng-c4049699292] {
  background: #ccfbf1;
  color: #0f766e;
}
.day-checkbox[_ngcontent-ng-c4049699292] {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #ef4444;
}
.day-box-body[_ngcontent-ng-c4049699292] {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.day-title[_ngcontent-ng-c4049699292] {
  font-size: 14px;
  font-weight: 700;
  color: #0B191E;
}
.day-status[_ngcontent-ng-c4049699292] {
  font-size: 11px;
  font-weight: 600;
}
.day-select-box.blocked[_ngcontent-ng-c4049699292]   .day-status[_ngcontent-ng-c4049699292] {
  color: #dc2626;
}
.day-select-box[_ngcontent-ng-c4049699292]:not(.blocked)   .day-status[_ngcontent-ng-c4049699292] {
  color: #059669;
}
html.dark[_ngcontent-ng-c4049699292]   .pref-block-days-container[_ngcontent-ng-c4049699292] {
  background: rgba(15, 23, 42, 0.6);
  border-color: rgba(51, 65, 85, 0.6);
}
html.dark[_ngcontent-ng-c4049699292]   .day-select-box[_ngcontent-ng-c4049699292] {
  background: rgba(30, 41, 59, 0.7);
  border-color: rgba(51, 65, 85, 0.8);
}
html.dark[_ngcontent-ng-c4049699292]   .day-select-box.blocked[_ngcontent-ng-c4049699292] {
  background: rgba(127, 29, 29, 0.25);
  border-color: rgba(239, 68, 68, 0.5);
}
html.dark[_ngcontent-ng-c4049699292]   .day-select-box[_ngcontent-ng-c4049699292]:not(.blocked) {
  background: rgba(15, 118, 110, 0.18);
  border-color: rgba(45, 212, 191, 0.35);
}
html.dark[_ngcontent-ng-c4049699292]   .day-title[_ngcontent-ng-c4049699292] {
  color: #f1f5f9;
}
html.dark[_ngcontent-ng-c4049699292]   .preset-pill[_ngcontent-ng-c4049699292] {
  background: #1e293b;
  border-color: #334155;
  color: #cbd5e1;
}
html.dark[_ngcontent-ng-c4049699292]   .preset-pill[_ngcontent-ng-c4049699292]:hover {
  background: rgba(15, 118, 110, 0.3);
  color: #2dd4bf;
  border-color: #2dd4bf;
}
html.dark[_ngcontent-ng-c4049699292]   .preset-pill.active[_ngcontent-ng-c4049699292] {
  background: #0f766e;
  border-color: #2dd4bf;
  color: #ffffff;
}
.label-with-action[_ngcontent-ng-c4049699292] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}
.label-with-action[_ngcontent-ng-c4049699292]   label[_ngcontent-ng-c4049699292] {
  margin-bottom: 0 !important;
}
.btn-sync-schedule[_ngcontent-ng-c4049699292] {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(15, 118, 110, 0.1);
  color: #0f766e;
  border: 1px solid rgba(15, 118, 110, 0.25);
  border-radius: 6px;
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-sync-schedule[_ngcontent-ng-c4049699292]:hover {
  background: #0f766e;
  color: #ffffff;
  border-color: #0f766e;
  transform: translateY(-1px);
}
.btn-sync-schedule[_ngcontent-ng-c4049699292]   svg[_ngcontent-ng-c4049699292] {
  transition: transform 0.3s ease;
}
.btn-sync-schedule[_ngcontent-ng-c4049699292]:hover   svg[_ngcontent-ng-c4049699292] {
  transform: rotate(180deg);
}
.schedule-derived-hint[_ngcontent-ng-c4049699292] {
  display: block;
  font-size: 11px;
  color: #64748b;
  margin-top: 5px;
  line-height: 1.4;
}
.schedule-derived-hint[_ngcontent-ng-c4049699292]   strong[_ngcontent-ng-c4049699292] {
  color: #0f766e;
}
html.dark[_ngcontent-ng-c4049699292]   .btn-sync-schedule[_ngcontent-ng-c4049699292] {
  background: rgba(45, 212, 191, 0.15);
  color: #2dd4bf;
  border-color: rgba(45, 212, 191, 0.3);
}
html.dark[_ngcontent-ng-c4049699292]   .btn-sync-schedule[_ngcontent-ng-c4049699292]:hover {
  background: #0f766e;
  color: #ffffff;
  border-color: #2dd4bf;
}
html.dark[_ngcontent-ng-c4049699292]   .schedule-derived-hint[_ngcontent-ng-c4049699292] {
  color: #94a3b8;
}
html.dark[_ngcontent-ng-c4049699292]   .schedule-derived-hint[_ngcontent-ng-c4049699292]   strong[_ngcontent-ng-c4049699292] {
  color: #2dd4bf;
}
/*# sourceMappingURL=/lecturer-profile.css.map */</style><style ng-app-id="ng">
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
  <app-root ng-version="21.2.15" ngh="2" ng-server-context="ssg"><router-outlet></router-outlet><app-lecturer-profile _nghost-ng-c4049699292="" ngh="1"><div _ngcontent-ng-c4049699292="" class="lecturer-layout"><app-sidebar-lect _ngcontent-ng-c4049699292="" _nghost-ng-c2108382742="" ngh="0"><aside _ngcontent-ng-c2108382742="" class="sidebar"><div _ngcontent-ng-c2108382742="" class="sidebar-header"><div _ngcontent-ng-c2108382742="" class="brand-icon">AL</div><h2 _ngcontent-ng-c2108382742="">ALCAS</h2><span _ngcontent-ng-c2108382742="" class="role-badge lecturer">Lecturer</span></div><nav _ngcontent-ng-c2108382742="" class="sidebar-nav"><a _ngcontent-ng-c2108382742="" routerlink="/lecturer" routerlinkactive="active" class="nav-item" href="/lecturer" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg><span _ngcontent-ng-c2108382742="">Overview</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/schedule" routerlinkactive="active" class="nav-item" href="/lecturer/schedule" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span _ngcontent-ng-c2108382742="">My Schedule</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/appointments" routerlinkactive="active" class="nav-item" href="/lecturer/appointments" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg><span _ngcontent-ng-c2108382742="">Appointments</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/history" routerlinkactive="active" class="nav-item" href="/lecturer/history" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg><span _ngcontent-ng-c2108382742="">Consultation History</span></a><a _ngcontent-ng-c2108382742="" routerlink="/lecturer/profile" routerlinkactive="active" class="nav-item active" href="/lecturer/profile" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg><span _ngcontent-ng-c2108382742="">My Profile</span></a><div _ngcontent-ng-c2108382742="" class="notif-sidebar-container"><button _ngcontent-ng-c2108382742="" title="Toggle Live Notifications" class="nav-item notif-nav-btn" jsaction="click:;"><div _ngcontent-ng-c2108382742="" class="notif-left"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg><span _ngcontent-ng-c2108382742="">Notifications</span></div><!--container--><!--container--></button></div><button _ngcontent-ng-c2108382742="" title="Toggle Dark/Light Mode" class="theme-toggle-nav-btn" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg><span _ngcontent-ng-c2108382742="">Dark Mode</span><!--ng-container--><!--container--><!--container--></button></nav><div _ngcontent-ng-c2108382742="" class="sidebar-footer"><button _ngcontent-ng-c2108382742="" class="logout-btn" jsaction="click:;"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="nav-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg><span _ngcontent-ng-c2108382742="">Sign Out</span></button></div></aside><!--container--><div _ngcontent-ng-c2108382742="" class="quick-drawer-panel" jsaction="click:;"><div _ngcontent-ng-c2108382742="" class="drawer-header"><div _ngcontent-ng-c2108382742="" class="drawer-title-area"><div _ngcontent-ng-c2108382742="" class="title-with-badge"><h3 _ngcontent-ng-c2108382742="">Live Notifications</h3><!--container--></div><p _ngcontent-ng-c2108382742="" class="drawer-subtitle">Real-time alerts, bookings, and system updates</p></div><div _ngcontent-ng-c2108382742="" class="drawer-header-actions"><div _ngcontent-ng-c2108382742="" title="Toggle Notifications On/Off" class="notif-switch-box" jsaction="click:;"><span _ngcontent-ng-c2108382742="" class="switch-label">On</span><div _ngcontent-ng-c2108382742="" class="toggle-pill on"><span _ngcontent-ng-c2108382742="" class="toggle-thumb"></span></div></div><button _ngcontent-ng-c2108382742="" title="Close Drawer" class="drawer-close-btn" jsaction="click:;">×</button></div></div><div _ngcontent-ng-c2108382742="" class="drawer-filter-bar"><button _ngcontent-ng-c2108382742="" class="filter-pill active" jsaction="click:;"> All (0) </button><button _ngcontent-ng-c2108382742="" class="filter-pill" jsaction="click:;"> Bookings </button><button _ngcontent-ng-c2108382742="" class="filter-pill" jsaction="click:;"> Reschedules </button><button _ngcontent-ng-c2108382742="" class="filter-pill" jsaction="click:;"> System </button></div><!--container--><!--container--><div _ngcontent-ng-c2108382742="" class="drawer-body"><!--container--><div _ngcontent-ng-c2108382742="" class="drawer-empty-state"><div _ngcontent-ng-c2108382742="" class="empty-icon-wrap"><svg _ngcontent-ng-c2108382742="" fill="none" stroke="currentColor" viewBox="0 0 24 24" class="empty-icon"><path _ngcontent-ng-c2108382742="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg></div><h4 _ngcontent-ng-c2108382742="">All Caught Up!</h4><p _ngcontent-ng-c2108382742="">No notifications found in this category.</p></div><!--container--><!--container--><!--container--><!--ng-container--><!--container--></div></div><!--container--></app-sidebar-lect><main _ngcontent-ng-c4049699292="" class="main-content dashboard-modern-bg"><div _ngcontent-ng-c4049699292="" class="dashboard-wrapper"><div _ngcontent-ng-c4049699292="" class="dashboard-header flex-between"><div _ngcontent-ng-c4049699292=""><h1 _ngcontent-ng-c4049699292="" class="page-title">My Profile</h1><p _ngcontent-ng-c4049699292="" class="page-subtitle">Manage your personal information and account security.</p></div></div><!--container--><!--container--><!--container--></div></main></div></app-lecturer-profile><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"41":"t46","42":"t47","44":"t48","45":"t49","52":"t50","59":"t51","70":"t52","71":"t53","73":"t54","74":"t55","75":"t59"},"c":{"41":[],"42":[],"44":[{"i":"t48","r":3,"e":{"0":2}}],"45":[],"52":[],"59":[],"70":[{"i":"t52","r":1}],"71":[],"73":[],"74":[{"i":"t55","r":5,"e":{"0":4},"t":{"1":"t56","2":"t57","3":"t58"},"c":{"1":[{"i":"t56","r":1}],"2":[],"3":[]}}],"75":[]}},{"t":{"10":"t60","11":"t61"},"c":{"10":[],"11":[{"i":"t61","r":1,"t":{"0":"t62"},"c":{"0":[]}}]}},{"c":{"0":[{"i":"c4049699292","r":1}]}}]}</script></body></html>`;