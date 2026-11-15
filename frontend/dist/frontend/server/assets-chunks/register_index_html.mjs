export default `<!DOCTYPE html><html lang="en"><head>
  <meta charset="utf-8">
  <title>Frontend</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
<link rel="stylesheet" href="styles.css"><link rel="preload" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;display=swap" as="style"><style ng-app-id="ng">
.login-page-wrapper[_ngcontent-ng-c886261107] {
  --teal-dark: #0F766E;
  --teal-medium: #0D9488;
  --teal-light: #14B8A6;
  --turquoise: #2DD4BF;
  --cyan: #06B6D4;
  --dark-accent: #042F2E;
  --bg-gradient:
    radial-gradient(
      circle at 10% 20%,
      #14B8A6 0%,
      #0D9488 40%,
      #0F766E 90%);
  --card-bg: rgba(255, 255, 255, 0.82);
  --card-border: rgba(255, 255, 255, 0.35);
  --input-bg: #FFFFFF;
  --text-main: #042F2E;
  --text-muted: #115E59;
  --border-color: #CCFBF1;
  --motif-color: rgba(255, 255, 255, 0.22);
  --shadow-card: 0 20px 40px -15px rgba(4, 47, 46, 0.15), 0 10px 10px -10px rgba(4, 47, 46, 0.05);
  --shadow-input-focus: 0 0 0 4px rgba(20, 184, 166, 0.18);
  min-height: 100vh;
  width: 100%;
  display: flex;
  position: relative;
  background: var(--bg-gradient);
  color: var(--text-color);
  font-family:
    "Space Grotesk",
    system-ui,
    -apple-system,
    sans-serif;
  overflow-x: hidden;
  overflow-y: auto;
  transition: background 0.4s ease, color 0.4s ease;
}
.dark[_nghost-ng-c886261107]   .login-page-wrapper[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .login-page-wrapper[_ngcontent-ng-c886261107] {
  --bg-gradient:
    radial-gradient(
      circle at 10% 20%,
      #0D9488 0%,
      #0F766E 40%,
      #042F2E 90%);
  --card-bg: rgba(11, 23, 27, 0.75);
  --card-border: rgba(255, 255, 255, 0.08);
  --input-bg: #0D1E21;
  --text-main: #F2FBF9;
  --text-muted: #99F6E4;
  --border-color: #115E59;
  --motif-color: rgba(45, 212, 191, 0.15);
  --shadow-card: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
  --shadow-input-focus: 0 0 0 4px rgba(45, 212, 191, 0.25);
}
.centered-container[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 2rem;
  z-index: 10;
  position: relative;
}
.fluid-teal-backdrop[_ngcontent-ng-c886261107] {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}
.glow-orb[_ngcontent-ng-c886261107] {
  position: absolute;
  border-radius: 50%;
  filter: blur(140px);
  opacity: 0.35;
  transition: opacity 0.5s ease;
}
.orb-1[_ngcontent-ng-c886261107] {
  top: -20%;
  left: -10%;
  width: 600px;
  height: 600px;
  background-color: var(--turquoise);
  animation: _ngcontent-ng-c886261107_float-orb 28s ease-in-out infinite alternate;
}
.orb-2[_ngcontent-ng-c886261107] {
  bottom: -20%;
  right: -10%;
  width: 700px;
  height: 700px;
  background-color: var(--cyan);
  animation: _ngcontent-ng-c886261107_float-orb 32s ease-in-out infinite alternate-reverse;
}
.orb-3[_ngcontent-ng-c886261107] {
  top: 30%;
  right: 20%;
  width: 500px;
  height: 500px;
  background-color: #059669;
  animation: _ngcontent-ng-c886261107_float-orb 25s ease-in-out infinite alternate;
}
@keyframes _ngcontent-ng-c886261107_float-orb {
  0% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(80px, -50px) scale(1.1);
  }
  100% {
    transform: translate(-40px, 60px) scale(0.95);
  }
}
.university-motifs[_ngcontent-ng-c886261107] {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 3;
}
.motif-svg[_ngcontent-ng-c886261107] {
  position: absolute;
  color: var(--motif-color);
  fill: none;
  opacity: 0.85;
  transition: color 0.5s ease;
}
.motif-cap[_ngcontent-ng-c886261107] {
  top: 15%;
  left: 12%;
  width: 90px;
  height: 90px;
  animation: _ngcontent-ng-c886261107_float-motif 12s ease-in-out infinite alternate;
}
.motif-books[_ngcontent-ng-c886261107] {
  bottom: 15%;
  left: 10%;
  width: 100px;
  height: 100px;
  animation: _ngcontent-ng-c886261107_float-motif 15s ease-in-out infinite alternate-reverse;
}
.motif-chat[_ngcontent-ng-c886261107] {
  top: 20%;
  right: 12%;
  width: 85px;
  height: 85px;
  animation: _ngcontent-ng-c886261107_float-motif 10s ease-in-out infinite alternate;
}
.motif-calendar[_ngcontent-ng-c886261107] {
  bottom: 18%;
  right: 15%;
  width: 90px;
  height: 90px;
  animation: _ngcontent-ng-c886261107_float-motif 14s ease-in-out infinite alternate-reverse;
}
@keyframes _ngcontent-ng-c886261107_float-motif {
  0% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(4deg) scale(1.05);
  }
  100% {
    transform: translateY(0) rotate(0deg);
  }
}
.login-card[_ngcontent-ng-c886261107] {
  width: 100%;
  max-width: 600px;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 2.25rem 2.25rem;
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s ease,
    box-shadow 0.4s ease;
}
.login-card[_ngcontent-ng-c886261107]:hover {
  transform: translateY(-4px);
  border-color: rgba(45, 212, 191, 0.5);
  box-shadow: 0 30px 60px -15px rgba(11, 23, 27, 0.25), var(--shadow-card);
}
.card-header-brand[_ngcontent-ng-c886261107] {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 1.5rem;
}
.logo-box[_ngcontent-ng-c886261107] {
  width: 76px;
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 20px;
  padding: 0.6rem;
  margin-bottom: 0.85rem;
  box-shadow: 0 4px 15px rgba(15, 23, 42, 0.05);
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.login-card[_ngcontent-ng-c886261107]:hover   .logo-box[_ngcontent-ng-c886261107] {
  transform: scale(1.06) rotate(3deg);
  border-color: var(--turquoise);
}
.uum-logo[_ngcontent-ng-c886261107] {
  width: 100%;
  height: 100%;
}
.project-title[_ngcontent-ng-c886261107] {
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-main);
  margin: 0 0 0.5rem 0;
}
.welcome-message[_ngcontent-ng-c886261107] {
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--text-muted);
  margin: 0;
}
.login-form[_ngcontent-ng-c886261107] {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}
.form-group[_ngcontent-ng-c886261107] {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.form-label[_ngcontent-ng-c886261107] {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-main);
}
.input-wrapper[_ngcontent-ng-c886261107] {
  position: relative;
  display: flex;
  align-items: center;
}
.input-icon[_ngcontent-ng-c886261107] {
  position: absolute;
  left: 1rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  transition: color 0.3s ease;
}
.input-icon[_ngcontent-ng-c886261107]   svg[_ngcontent-ng-c886261107] {
  width: 18px;
  height: 18px;
}
.form-control[_ngcontent-ng-c886261107] {
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 2.75rem;
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text-main);
  background-color: var(--input-bg);
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  outline: none;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    background-color 0.3s ease;
}
.form-control[_ngcontent-ng-c886261107]:focus {
  border-color: var(--teal-light);
  box-shadow: var(--shadow-input-focus);
}
.form-control[_ngcontent-ng-c886261107]:focus    + .input-icon[_ngcontent-ng-c886261107] {
  color: var(--teal-light);
}
.password-toggle-btn[_ngcontent-ng-c886261107] {
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.3s ease;
}
.password-toggle-btn[_ngcontent-ng-c886261107]:hover {
  color: var(--teal-light);
}
.password-toggle-btn[_ngcontent-ng-c886261107]   svg[_ngcontent-ng-c886261107] {
  width: 20px;
  height: 20px;
}
.password-input[_ngcontent-ng-c886261107] {
  padding-right: 2.75rem;
}
.role-badge-container[_ngcontent-ng-c886261107] {
  margin-top: 0.5rem;
}
.role-badge[_ngcontent-ng-c886261107] {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #FEF3C7;
  border: 1.5px solid #FDE68A;
  border-radius: 8px;
  padding: 0.45rem 0.85rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: #78350F;
  box-shadow: 0 2px 4px rgba(120, 53, 15, 0.05);
  transition: all 0.3s ease;
}
.dark[_nghost-ng-c886261107]   .role-badge[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .role-badge[_ngcontent-ng-c886261107] {
  background-color: rgba(245, 158, 11, 0.1);
  border-color: rgba(245, 158, 11, 0.25);
  color: #FBBF24;
  box-shadow: none;
}
.status-indicator-dot[_ngcontent-ng-c886261107] {
  width: 6px;
  height: 6px;
  background-color: #D97706;
  border-radius: 50%;
  box-shadow: 0 0 6px #F59E0B;
}
.dark[_nghost-ng-c886261107]   .status-indicator-dot[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .status-indicator-dot[_ngcontent-ng-c886261107] {
  background-color: #FBBF24;
  box-shadow: 0 0 6px #FBBF24;
}
.role-label[_ngcontent-ng-c886261107] {
  color: var(--text-muted);
}
.role-value[_ngcontent-ng-c886261107] {
  text-transform: uppercase;
  font-weight: 800;
  letter-spacing: 0.05em;
}
.form-options[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.5rem;
  font-size: 0.85rem;
}
.checkbox-container[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  position: relative;
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  padding-left: 1.75rem;
}
.checkbox-container[_ngcontent-ng-c886261107]   input[_ngcontent-ng-c886261107] {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}
.custom-checkbox[_ngcontent-ng-c886261107] {
  position: absolute;
  top: 50%;
  left: 0;
  transform: translateY(-50%);
  height: 18px;
  width: 18px;
  background-color: var(--input-bg);
  border: 1.5px solid var(--border-color);
  border-radius: 6px;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.checkbox-container[_ngcontent-ng-c886261107]:hover   input[_ngcontent-ng-c886261107]    ~ .custom-checkbox[_ngcontent-ng-c886261107] {
  border-color: var(--teal-light);
}
.checkbox-container[_ngcontent-ng-c886261107]   input[_ngcontent-ng-c886261107]:checked    ~ .custom-checkbox[_ngcontent-ng-c886261107] {
  background-color: var(--teal-medium);
  border-color: var(--teal-medium);
}
.custom-checkbox[_ngcontent-ng-c886261107]::after {
  content: "";
  position: absolute;
  display: none;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.checkbox-container[_ngcontent-ng-c886261107]   input[_ngcontent-ng-c886261107]:checked    ~ .custom-checkbox[_ngcontent-ng-c886261107]::after {
  display: block;
}
.checkbox-label[_ngcontent-ng-c886261107] {
  font-weight: 600;
  color: var(--text-muted);
}
.checkbox-container[_ngcontent-ng-c886261107]:hover   .checkbox-label[_ngcontent-ng-c886261107] {
  color: var(--text-main);
}
.forgot-link[_ngcontent-ng-c886261107] {
  color: var(--text-muted);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;
}
.forgot-link[_ngcontent-ng-c886261107]:hover {
  color: var(--teal-light);
}
.btn-login[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background:
    linear-gradient(
      135deg,
      var(--teal-medium) 0%,
      var(--teal-dark) 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 12px;
  padding: 0.95rem;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(15, 118, 110, 0.25);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  margin-top: 0.75rem;
}
.btn-login[_ngcontent-ng-c886261107]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(15, 118, 110, 0.35);
  background:
    linear-gradient(
      135deg,
      var(--teal-light) 0%,
      var(--teal-medium) 100%);
}
.btn-login[_ngcontent-ng-c886261107]:active:not(:disabled) {
  transform: translateY(0);
}
.btn-login[_ngcontent-ng-c886261107]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}
.btn-arrow-icon[_ngcontent-ng-c886261107] {
  width: 16px;
  height: 16px;
  transition: transform 0.3s ease;
}
.btn-login[_ngcontent-ng-c886261107]:hover:not(:disabled)   .btn-arrow-icon[_ngcontent-ng-c886261107] {
  transform: translateX(4px);
}
.register-footer[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  margin-top: 1rem;
}
.register-text[_ngcontent-ng-c886261107] {
  color: var(--text-muted);
  font-weight: 500;
}
.register-link[_ngcontent-ng-c886261107] {
  color: var(--teal-medium);
  text-decoration: none;
  font-weight: 700;
  transition: color 0.2s ease;
}
.register-link[_ngcontent-ng-c886261107]:hover {
  color: var(--teal-dark);
  text-decoration: underline;
}
.dark[_nghost-ng-c886261107]   .register-link[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .register-link[_ngcontent-ng-c886261107] {
  color: var(--turquoise);
}
.dark[_nghost-ng-c886261107]   .register-link[_ngcontent-ng-c886261107]:hover, .dark   [_nghost-ng-c886261107]   .register-link[_ngcontent-ng-c886261107]:hover {
  color: #22D3EE;
}
.theme-toggle-btn[_ngcontent-ng-c886261107] {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  z-index: 99;
  background-color: var(--card-bg);
  border: 1.5px solid var(--card-border);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-main);
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
  transition:
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.3s ease,
    background-color 0.3s ease,
    color 0.3s ease;
}
.theme-toggle-btn[_ngcontent-ng-c886261107]:hover {
  transform: scale(1.08) rotate(15deg);
  border-color: var(--teal-light);
}
.icon-sun[_ngcontent-ng-c886261107] {
  width: 20px;
  height: 20px;
  color: #FBBF24;
}
.icon-moon[_ngcontent-ng-c886261107] {
  width: 20px;
  height: 20px;
  color: var(--teal-dark);
}
.dark[_nghost-ng-c886261107]   .icon-moon[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .icon-moon[_ngcontent-ng-c886261107] {
  color: #E2E8F0;
}
.animate-fade-in[_ngcontent-ng-c886261107] {
  animation: _ngcontent-ng-c886261107_fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes _ngcontent-ng-c886261107_fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (max-width: 768px) {
  .motif-svg[_ngcontent-ng-c886261107] {
    transform: scale(0.7);
  }
}
@media (max-width: 480px) {
  .centered-container[_ngcontent-ng-c886261107] {
    padding: 1rem;
  }
  .login-card[_ngcontent-ng-c886261107] {
    padding: 2.25rem 1.5rem;
    border-radius: 12px;
  }
  .university-motifs[_ngcontent-ng-c886261107] {
    display: none;
  }
}


.register-card[_ngcontent-ng-c886261107] {
  max-width: 700px;
}
.form-grid-container[_ngcontent-ng-c886261107] {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}
.select-control[_ngcontent-ng-c886261107] {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%230D9488' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 16px;
  padding-right: 2.5rem;
  cursor: pointer;
}
.dark[_nghost-ng-c886261107]   .select-control[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .select-control[_ngcontent-ng-c886261107] {
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%232DD4BF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
}
.alert[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 12px;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 0.75rem;
}
.alert-danger[_ngcontent-ng-c886261107] {
  background-color: #FEF2F2;
  border: 1.5px solid #FEE2E2;
  color: #991B1B;
}
.dark[_nghost-ng-c886261107]   .alert-danger[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .alert-danger[_ngcontent-ng-c886261107] {
  background-color: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.2);
  color: #F87171;
}
.alert-success[_ngcontent-ng-c886261107] {
  background-color: #ECFDF5;
  border: 1.5px solid #D1FAE5;
  color: #065F46;
}
.dark[_nghost-ng-c886261107]   .alert-success[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .alert-success[_ngcontent-ng-c886261107] {
  background-color: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.2);
  color: #34D399;
}
.alert-icon[_ngcontent-ng-c886261107] {
  font-size: 1.1rem;
  line-height: 1;
}
.alert-text[_ngcontent-ng-c886261107] {
  flex: 1;
}
.register-actions[_ngcontent-ng-c886261107] {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1rem;
  margin-top: 1.25rem;
}
.btn-cancel[_ngcontent-ng-c886261107] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 1.8rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-main);
  background-color: transparent;
  border: 1.5px solid var(--border-color);
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;
}
.btn-cancel[_ngcontent-ng-c886261107]:hover {
  border-color: var(--teal-medium);
  background-color: rgba(13, 148, 136, 0.05);
  transform: translateY(-1px);
}
.btn-login-small[_ngcontent-ng-c886261107] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.8rem 2.2rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: #FFFFFF;
  background:
    linear-gradient(
      135deg,
      var(--teal-medium) 0%,
      var(--teal-dark) 100%);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(15, 118, 110, 0.25);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.btn-login-small[_ngcontent-ng-c886261107]:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(15, 118, 110, 0.35);
  background:
    linear-gradient(
      135deg,
      var(--teal-light) 0%,
      var(--teal-medium) 100%);
}
.btn-login-small[_ngcontent-ng-c886261107]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  box-shadow: none;
}
.label-row[_ngcontent-ng-c886261107] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.35rem;
}
.label-row[_ngcontent-ng-c886261107]   .form-label[_ngcontent-ng-c886261107] {
  margin-bottom: 0;
}
.btn-regenerate-email[_ngcontent-ng-c886261107] {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: none;
  border: none;
  color: var(--teal-medium, #0D9488);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}
.btn-regenerate-email[_ngcontent-ng-c886261107]:hover {
  color: var(--teal-dark, #0F766E);
  background-color: rgba(13, 148, 136, 0.1);
  transform: translateY(-1px);
}
.dark[_nghost-ng-c886261107]   .btn-regenerate-email[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .btn-regenerate-email[_ngcontent-ng-c886261107] {
  color: var(--teal-light, #2DD4BF);
}
.dark[_nghost-ng-c886261107]   .btn-regenerate-email[_ngcontent-ng-c886261107]:hover, .dark   [_nghost-ng-c886261107]   .btn-regenerate-email[_ngcontent-ng-c886261107]:hover {
  color: #5EEAD4;
  background-color: rgba(45, 212, 191, 0.15);
}
.feather-mini[_ngcontent-ng-c886261107] {
  width: 14px;
  height: 14px;
}
.field-hint[_ngcontent-ng-c886261107] {
  display: block;
  font-size: 0.76rem;
  color: var(--text-muted, #64748B);
  margin-top: 0.35rem;
  line-height: 1.35;
}
.field-hint[_ngcontent-ng-c886261107]   code[_ngcontent-ng-c886261107] {
  background-color: rgba(13, 148, 136, 0.08);
  color: var(--teal-dark, #0F766E);
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  font-size: 0.76rem;
  font-weight: 600;
}
.dark[_nghost-ng-c886261107]   .field-hint[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .field-hint[_ngcontent-ng-c886261107] {
  color: #94A3B8;
}
.dark[_nghost-ng-c886261107]   .field-hint[_ngcontent-ng-c886261107]   code[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .field-hint[_ngcontent-ng-c886261107]   code[_ngcontent-ng-c886261107] {
  background-color: rgba(45, 212, 191, 0.12);
  color: #2DD4BF;
}
.input-wrapper.input-wrapper-warning[_ngcontent-ng-c886261107] {
  border-color: #F59E0B !important;
  box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.18) !important;
}
.input-wrapper.input-wrapper-success[_ngcontent-ng-c886261107] {
  border-color: #10B981 !important;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15) !important;
}
.input-state-badge[_ngcontent-ng-c886261107] {
  position: absolute;
  right: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}
.input-state-badge.text-success[_ngcontent-ng-c886261107] {
  color: #10B981;
}
.input-state-badge.text-warning[_ngcontent-ng-c886261107] {
  color: #F59E0B;
}
.state-feather[_ngcontent-ng-c886261107] {
  width: 18px;
  height: 18px;
}
.email-detection-badge.verified[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.45rem;
  padding: 0.5rem 0.75rem;
  background-color: #ECFDF5;
  border: 1px solid #A7F3D0;
  border-radius: 8px;
  font-size: 0.78rem;
  color: #065F46;
  line-height: 1.35;
}
.badge-feather[_ngcontent-ng-c886261107] {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: #059669;
}
.dark[_nghost-ng-c886261107]   .email-detection-badge.verified[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .email-detection-badge.verified[_ngcontent-ng-c886261107] {
  background-color: rgba(16, 185, 129, 0.12);
  border-color: rgba(16, 185, 129, 0.25);
  color: #6EE7B7;
}
.dark[_nghost-ng-c886261107]   .badge-feather[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .badge-feather[_ngcontent-ng-c886261107] {
  color: #34D399;
}
.email-warning-box[_ngcontent-ng-c886261107] {
  margin-top: 0.5rem;
  padding: 0.85rem 1rem;
  background: #FFFBEB;
  border: 1.5px solid #FCD34D;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.08);
}
.warning-box-top[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.45rem;
  flex-wrap: wrap;
}
.warning-tag[_ngcontent-ng-c886261107] {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: #B45309;
}
.warning-box-icon[_ngcontent-ng-c886261107] {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: #D97706;
}
.btn-convert-domain[_ngcontent-ng-c886261107] {
  background:
    linear-gradient(
      135deg,
      #D97706 0%,
      #B45309 100%);
  color: #FFFFFF;
  border: none;
  border-radius: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  padding: 0.3rem 0.65rem;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 6px rgba(180, 83, 9, 0.2);
}
.btn-convert-domain[_ngcontent-ng-c886261107]:hover {
  background:
    linear-gradient(
      135deg,
      #F59E0B 0%,
      #D97706 100%);
  transform: translateY(-1px);
}
.warning-explanation[_ngcontent-ng-c886261107] {
  font-size: 0.8rem;
  color: #92400E;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}
.warning-forgot-password-callout[_ngcontent-ng-c886261107] {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  background-color: rgba(217, 119, 6, 0.1);
  border-left: 3px solid #D97706;
  border-radius: 6px;
  padding: 0.5rem 0.65rem;
  font-size: 0.77rem;
  color: #78350F;
  line-height: 1.4;
}
.warning-forgot-password-callout[_ngcontent-ng-c886261107]   strong[_ngcontent-ng-c886261107] {
  color: #78350F;
}
.warning-forgot-password-callout[_ngcontent-ng-c886261107]   em[_ngcontent-ng-c886261107] {
  font-style: normal;
  text-decoration: underline;
  font-weight: 600;
}
.key-icon[_ngcontent-ng-c886261107] {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
  color: #B45309;
  margin-top: 1px;
}
.dark[_nghost-ng-c886261107]   .email-warning-box[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .email-warning-box[_ngcontent-ng-c886261107] {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.35);
}
.dark[_nghost-ng-c886261107]   .warning-tag[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .warning-tag[_ngcontent-ng-c886261107] {
  color: #FBBF24;
}
.dark[_nghost-ng-c886261107]   .warning-box-icon[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .warning-box-icon[_ngcontent-ng-c886261107] {
  color: #FBBF24;
}
.dark[_nghost-ng-c886261107]   .warning-explanation[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .warning-explanation[_ngcontent-ng-c886261107] {
  color: #FDE68A;
}
.dark[_nghost-ng-c886261107]   .warning-forgot-password-callout[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .warning-forgot-password-callout[_ngcontent-ng-c886261107] {
  background-color: rgba(245, 158, 11, 0.12);
  border-left-color: #F59E0B;
  color: #FEF3C7;
}
.dark[_nghost-ng-c886261107]   .warning-forgot-password-callout[_ngcontent-ng-c886261107]   strong[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .warning-forgot-password-callout[_ngcontent-ng-c886261107]   strong[_ngcontent-ng-c886261107] {
  color: #FFFBEB;
}
.dark[_nghost-ng-c886261107]   .key-icon[_ngcontent-ng-c886261107], .dark   [_nghost-ng-c886261107]   .key-icon[_ngcontent-ng-c886261107] {
  color: #FBBF24;
}
/*# sourceMappingURL=/register.css.map */</style></head>
<body><!--nghm--><script type="text/javascript" id="ng-event-dispatch-contract">(()=>{function p(t,n,r,o,e,i,f,m){return{eventType:t,event:n,targetElement:r,eic:o,timeStamp:e,eia:i,eirp:f,eiack:m}}function u(t){let n=[],r=e=>{n.push(e)};return{c:t,q:n,et:[],etc:[],d:r,h:e=>{r(p(e.type,e,e.target,t,Date.now()))}}}function s(t,n,r){for(let o=0;o<n.length;o++){let e=n[o];(r?t.etc:t.et).push(e),t.c.addEventListener(e,t.h,r)}}function c(t,n,r,o,e=window){let i=u(t);e._ejsas||(e._ejsas={}),e._ejsas[n]=i,s(i,r),s(i,o,!0)}window.__jsaction_bootstrap=c;})();
</script><script>window.__jsaction_bootstrap(document.body,"ng",["submit","input","compositionstart","compositionend","change","click"],["blur"]);</script>
  <app-root ng-version="21.2.15" ngh="1" ng-server-context="ssg"><router-outlet></router-outlet><app-register _nghost-ng-c886261107="" ngh="0"><div _ngcontent-ng-c886261107="" class="login-page-wrapper"><div _ngcontent-ng-c886261107="" class="fluid-teal-backdrop"><div _ngcontent-ng-c886261107="" class="glow-orb orb-1"></div><div _ngcontent-ng-c886261107="" class="glow-orb orb-2"></div><div _ngcontent-ng-c886261107="" class="glow-orb orb-3"></div></div><div _ngcontent-ng-c886261107="" class="university-motifs"><svg _ngcontent-ng-c886261107="" viewBox="0 0 100 100" aria-hidden="true" class="motif-svg motif-cap"><polygon _ngcontent-ng-c886261107="" points="50,20 90,40 50,60 10,40" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"></polygon><polygon _ngcontent-ng-c886261107="" points="30,50 30,75 50,85 70,75 70,50" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"></polygon><path _ngcontent-ng-c886261107="" d="M70,40 L90,65 L90,80" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"></path><circle _ngcontent-ng-c886261107="" cx="90" cy="80" r="3" fill="currentColor"></circle></svg><svg _ngcontent-ng-c886261107="" viewBox="0 0 100 100" aria-hidden="true" class="motif-svg motif-books"><path _ngcontent-ng-c886261107="" d="M15,75 L80,75 L85,85 L20,85 Z" fill="none" stroke="currentColor" stroke-width="3"></path><path _ngcontent-ng-c886261107="" d="M15,75 L15,81 L20,85" fill="none" stroke="currentColor" stroke-width="3"></path><g _ngcontent-ng-c886261107="" transform="rotate(-15 45 45)"><rect _ngcontent-ng-c886261107="" x="30" y="25" width="45" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="3"></rect></g></svg><svg _ngcontent-ng-c886261107="" viewBox="0 0 100 100" aria-hidden="true" class="motif-svg motif-chat"><path _ngcontent-ng-c886261107="" d="M20,25 H80 A5,5 0 0,1 85,30 V65 A5,5 0 0,1 80,70 H45 L25,85 V70 H20 A5,5 0 0,1 15,65 V30 A5,5 0 0,1 20,25 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"></path><circle _ngcontent-ng-c886261107="" cx="35" cy="48" r="4" fill="currentColor"></circle><circle _ngcontent-ng-c886261107="" cx="50" cy="48" r="4" fill="currentColor"></circle><circle _ngcontent-ng-c886261107="" cx="65" cy="48" r="4" fill="currentColor"></circle></svg><svg _ngcontent-ng-c886261107="" viewBox="0 0 100 100" aria-hidden="true" class="motif-svg motif-calendar"><rect _ngcontent-ng-c886261107="" x="20" y="25" width="60" height="55" rx="8" fill="none" stroke="currentColor" stroke-width="3"></rect><line _ngcontent-ng-c886261107="" x1="20" y1="42" x2="80" y2="42" stroke="currentColor" stroke-width="3"></line><line _ngcontent-ng-c886261107="" x1="38" y1="18" x2="38" y2="28" stroke="currentColor" stroke-width="3" stroke-linecap="round"></line><line _ngcontent-ng-c886261107="" x1="62" y1="18" x2="62" y2="28" stroke="currentColor" stroke-width="3" stroke-linecap="round"></line><path _ngcontent-ng-c886261107="" d="M42,58 L48,64 L62,50" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></path></svg></div><div _ngcontent-ng-c886261107="" class="centered-container"><div _ngcontent-ng-c886261107="" class="login-card register-card"><div _ngcontent-ng-c886261107="" class="card-header-brand"><div _ngcontent-ng-c886261107="" class="logo-box"><svg _ngcontent-ng-c886261107="" viewBox="0 0 100 100" aria-label="UUM Logo" class="uum-logo"><defs _ngcontent-ng-c886261107=""><linearGradient _ngcontent-ng-c886261107="" id="uumGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop _ngcontent-ng-c886261107="" offset="0%" stop-color="#0F766E"></stop><stop _ngcontent-ng-c886261107="" offset="100%" stop-color="#2DD4BF"></stop></linearGradient></defs><path _ngcontent-ng-c886261107="" d="M50 5 L85 25 L85 65 L50 95 L15 65 L15 25 Z" fill="none" stroke="#2DD4BF" stroke-width="4" stroke-linejoin="round"></path><path _ngcontent-ng-c886261107="" d="M50 12 L77 28 L77 60 L50 86 L23 60 L23 28 Z" fill="url(#uumGrad)"></path><path _ngcontent-ng-c886261107="" d="M35 32 L35 55 C35 63, 65 63, 65 55 L65 32" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"></path><polygon _ngcontent-ng-c886261107="" points="50,18 53,24 60,24 55,28 57,34 50,30 43,34 45,28 40,24 47,24" fill="#2DD4BF"></polygon></svg></div><h2 _ngcontent-ng-c886261107="" class="project-title">STUDENT REGISTRATION</h2><p _ngcontent-ng-c886261107="" class="welcome-message">Join ALCAS to schedule your consultations.</p></div><form _ngcontent-ng-c886261107="" novalidate="" class="login-form ng-untouched ng-pristine ng-invalid" jsaction="submit:;"><!--container--><!--container--><div _ngcontent-ng-c886261107="" class="form-grid-container"><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="studentIdNumber" class="form-label">Matric Number</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle _ngcontent-ng-c886261107="" cx="12" cy="7" r="4"></circle></svg></span><input _ngcontent-ng-c886261107="" type="text" id="studentIdNumber" name="studentIdNumber" placeholder="e.g., 280123" required="" class="form-control ng-untouched ng-pristine ng-invalid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div></div><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="fullName" class="form-label">Full Name (as per IC/Passport)</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path _ngcontent-ng-c886261107="" d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path></svg></span><input _ngcontent-ng-c886261107="" type="text" id="fullName" name="fullName" placeholder="e.g., Nur Aisyah" required="" class="form-control ng-untouched ng-pristine ng-invalid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div></div><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="phone" class="form-label">Phone Number</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></span><input _ngcontent-ng-c886261107="" type="tel" id="phone" name="phone" placeholder="e.g., +60123456789" required="" class="form-control ng-untouched ng-pristine ng-invalid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"></div></div><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="school" class="form-label">School</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path _ngcontent-ng-c886261107="" d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path></svg></span><select _ngcontent-ng-c886261107="" id="school" name="school" required="" class="form-control select-control ng-untouched ng-pristine ng-invalid" jsaction="change:;blur:;"><option _ngcontent-ng-c886261107="" disabled="" selected="" hidden="" value="0: null">Select School</option><option _ngcontent-ng-c886261107="" value="1: 1">School of Computing (SOC)</option><option _ngcontent-ng-c886261107="" value="2: 2">School of Technology Management and Logistics (STML)</option><option _ngcontent-ng-c886261107="" value="3: 3">School of Business Management (SBM)</option><option _ngcontent-ng-c886261107="" value="4: 4">School of Quantitative Science (SQS)</option><option _ngcontent-ng-c886261107="" value="5: 5">Tunku Puteri Intan Shafinaz School of Accountancy (TISSA)</option><option _ngcontent-ng-c886261107="" value="6: 6">School of Economics, Finance and Banking (SEFB)</option><option _ngcontent-ng-c886261107="" value="7: 7">Islamic Business School (IBS)</option><option _ngcontent-ng-c886261107="" value="8: 8">UUM National Golf Academy (UUMNGA)</option><option _ngcontent-ng-c886261107="" value="9: 9">School of Creative Industry Management and Performing Arts (SCIMPA)</option><option _ngcontent-ng-c886261107="" value="10: 10">School of Multimedia Technology and Communication (SMMTC)</option><option _ngcontent-ng-c886261107="" value="11: 11">School of Applied Psychology, Sosial Work and Policy (SAPSP)</option><option _ngcontent-ng-c886261107="" value="12: 12">School of Education (SOE)</option><option _ngcontent-ng-c886261107="" value="13: 13">School of Languages, Civilisation and Philosophy (SLCP)</option><option _ngcontent-ng-c886261107="" value="14: 14">School of Law (SOL)</option><option _ngcontent-ng-c886261107="" value="15: 15">School of International Studies (SOIS)</option><option _ngcontent-ng-c886261107="" value="16: 16">School of Government (SOG)</option><option _ngcontent-ng-c886261107="" value="17: 17">School of Tourism, Hospitality and Event Management (STHEM)</option><!--container--></select></div></div><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="program" class="form-label">Program of Study</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M4 19.5A2.5 2.5 0 0 1 6 17h12a2.5 2.5 0 0 1 2 4.5H6A2.5 2.5 0 0 1 4 19.5z"></path><path _ngcontent-ng-c886261107="" d="M6 2V17H18V2z"></path></svg></span><select _ngcontent-ng-c886261107="" id="program" name="program" required="" class="form-control select-control ng-untouched ng-pristine" disabled="" jsaction="change:;blur:;"><option _ngcontent-ng-c886261107="" disabled="" selected="" hidden="" value="0: null">Select Program</option><!--container--></select></div></div><div _ngcontent-ng-c886261107="" class="form-group email-form-group"><div _ngcontent-ng-c886261107="" class="label-row"><label _ngcontent-ng-c886261107="" for="email" class="form-label"> Student Email Address </label><button _ngcontent-ng-c886261107="" type="button" title="Auto-generate student email from name and school" class="btn-regenerate-email" jsaction="click:;"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="feather-mini"><polyline _ngcontent-ng-c886261107="" points="23 4 23 10 17 10"></polyline><polyline _ngcontent-ng-c886261107="" points="1 20 1 14 7 14"></polyline><path _ngcontent-ng-c886261107="" d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg> Auto-generate </button></div><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline _ngcontent-ng-c886261107="" points="22,6 12,13 2,6"></polyline></svg></span><input _ngcontent-ng-c886261107="" type="email" id="email" name="email" placeholder="e.g., nur_aisyah@soc.uum.edu.my" required="" class="form-control ng-untouched ng-pristine ng-invalid" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"><!--container--><!--container--></div><!--container--><span _ngcontent-ng-c886261107="" class="field-hint"> Student email format with underscore: e.g. <code _ngcontent-ng-c886261107="">nur_aisyah@soc.uum.edu.my</code></span><!--container--></div><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="password" class="form-label">Password</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><rect _ngcontent-ng-c886261107="" x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path _ngcontent-ng-c886261107="" d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></span><input _ngcontent-ng-c886261107="" id="password" name="password" placeholder="••••••••" required="" class="form-control password-input ng-untouched ng-pristine ng-invalid" type="password" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"><button _ngcontent-ng-c886261107="" type="button" class="password-toggle-btn" aria-label="Show password" jsaction="click:;"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle _ngcontent-ng-c886261107="" cx="12" cy="12" r="3"></circle></svg><!--container--><!--container--></button></div></div><div _ngcontent-ng-c886261107="" class="form-group"><label _ngcontent-ng-c886261107="" for="confirmPassword" class="form-label">Confirm Password</label><div _ngcontent-ng-c886261107="" class="input-wrapper"><span _ngcontent-ng-c886261107="" class="input-icon"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><rect _ngcontent-ng-c886261107="" x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path _ngcontent-ng-c886261107="" d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg></span><input _ngcontent-ng-c886261107="" id="confirmPassword" name="confirmPassword" placeholder="••••••••" required="" class="form-control password-input ng-untouched ng-pristine ng-invalid" type="password" value="" jsaction="input:;blur:;compositionstart:;compositionend:;"><button _ngcontent-ng-c886261107="" type="button" class="password-toggle-btn" aria-label="Show password" jsaction="click:;"><svg _ngcontent-ng-c886261107="" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather"><path _ngcontent-ng-c886261107="" d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle _ngcontent-ng-c886261107="" cx="12" cy="12" r="3"></circle></svg><!--container--><!--container--></button></div></div></div><!--container--><div _ngcontent-ng-c886261107="" class="register-actions"><a _ngcontent-ng-c886261107="" routerlink="/login" class="btn-cancel" href="/login" jsaction="click:;">Cancel</a><button _ngcontent-ng-c886261107="" type="submit" class="btn-login-small" title="" disabled=""><span _ngcontent-ng-c886261107="">Submit</span><!--container--><!--container--></button></div><!--container--><!--container--></form></div></div></div></app-register><!--container--></app-root>
<script src="main.js" type="module"></script>

<script id="ng-state" type="application/json">{"__nghData__":[{"t":{"46":"t33","47":"t34","48":"t35","49":"t46","50":"t49"},"c":{"46":[],"47":[],"48":[{"i":"t35","r":1,"t":{"38":"t36","50":"t37","67":"t38","68":"t39","69":"t40","70":"t41","81":"t42","82":"t43","93":"t44","94":"t45"},"c":{"38":[{"i":"t36","r":1,"x":17}],"50":[],"67":[],"68":[],"69":[],"70":[{"i":"t41","r":1}],"81":[{"i":"t42","r":1}],"82":[],"93":[{"i":"t44","r":1}],"94":[]}}],"49":[{"i":"t46","r":1,"t":{"4":"t47","5":"t48"},"c":{"4":[{"i":"t47","r":1}],"5":[]}}],"50":[]}},{"c":{"0":[{"i":"c886261107","r":1}]}}]}</script></body></html>`;