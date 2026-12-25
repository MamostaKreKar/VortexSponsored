.auth-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
}

.auth-card {
  width: 100%;
  max-width: 420px;
  padding: 26px 20px;
}

.brand-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 8px;
}

.logo-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-yellow);
  box-shadow: 0 0 12px var(--color-yellow);
}

.brand-logo h1 span, .nav-brand h2 span {
  color: var(--color-yellow);
}

.subtitle {
  text-align: center;
  color: var(--text-muted);
  font-size: 13px;
  margin-bottom: 18px;
}

.auth-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  padding: 4px;
  margin-bottom: 18px;
}

.auth-tabs button {
  padding: 9px;
  border-radius: 8px;
  background: transparent;
  color: var(--text-muted);
  font-size: 13px;
}

.auth-tabs button.active {
  background: linear-gradient(135deg, var(--color-blue), var(--color-brown));
  color: #fff;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.input-group label {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 4px;
}

.otp-info {
  text-align: center;
  background: rgba(37, 99, 235, 0.14);
  padding: 12px;
  border-radius: 10px;
  font-size: 13px;
}

.otp-sim-box {
  display: block;
  margin-top: 6px;
  color: var(--color-yellow);
  font-weight: bold;
}

/* Navbar */
.glass-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: var(--nav-bg);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--card-border);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-btn {
  position: relative;
  background: rgba(139, 90, 43, 0.22);
  border: 1px solid rgba(234, 179, 8, 0.25);
  color: var(--text-main);
  width: 38px;
  height: 38px;
  border-radius: 10px;
  font-size: 16px;
}

.badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: var(--color-yellow);
  color: #111;
  font-size: 11px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 999px;
}

.welcome-banner {
  margin: 14px 16px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.welcome-banner p {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 4px;
}

.section-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 0 16px 14px;
}

.sec-tab {
  padding: 12px;
  border-radius: 12px;
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  color: var(--text-muted);
  font-size: 14px;
}

.sec-tab.active {
  background: linear-gradient(135deg, var(--color-blue), var(--color-brown));
  color: #fff;
  border-color: var(--color-yellow);
}

.content-section {
  padding: 0 16px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
}

.pill-info {
  font-size: 12px;
  color: var(--color-yellow);
  background: rgba(234, 179, 8, 0.14);
  border: 1px solid rgba(234, 179, 8, 0.3);
  padding: 5px 10px;
  border-radius: 999px;
}

.search-bar {
  padding: 8px;
  margin-bottom: 14px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

/* Sponsored Card Special Styling */
.item-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease;
}

.item-card:hover {
  transform: translateY(-4px);
}

.item-card.sponsored-card {
  border: 1.5px solid var(--color-yellow);
  box-shadow: 0 0 22px rgba(234, 179, 8, 0.16);
}

.item-card img {
  width: 100%;
  height: 175px;
  object-fit: cover;
  border-bottom: 1px solid var(--card-border);
}

.item-body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
}

.item-badge {
  display: inline-block;
  align-self: flex-start;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: bold;
  background: linear-gradient(90deg, var(--color-yellow), var(--color-brown));
  color: #111;
}

.item-badge.bazar-badge {
  background: rgba(37, 99, 235, 0.22);
  color: #60a5fa;
}

.item-meta {
  color: var(--text-muted);
  font-size: 12px;
}

.empty-state {
  text-align: center;
  padding: 40px 16px;
  color: var(--text-muted);
  grid-column: 1 / -1;
}

/* Settings Modal */
.settings-group {
  margin: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.settings-group label {
  font-size: 13px;
  color: var(--text-muted);
}

.theme-switcher {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.theme-btn {
  padding: 10px;
  border-radius: 10px;
  background: rgba(139, 90, 43, 0.15);
  color: var(--text-main);
  border: 1px solid var(--card-border);
}

.theme-btn.active {
  background: var(--color-yellow);
  color: #111;
  border-color: var(--color-yellow);
}

/* Modals */
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 100;
}

.modal-content {
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 22px 18px;
  position: relative;
}

.close-modal {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(139, 90, 43, 0.28);
  color: var(--text-main);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  font-size: 18px;
}

html[dir="ltr"] .close-modal {
  left: auto;
  right: 12px;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 14px;
}

.guide-list {
  margin: 14px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
  color: var(--text-muted);
}

.success-text {
  color: #4ade80;
  font-size: 13px;
  text-align: center;
}

.notif-list {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.notif-item {
  padding: 10px;
  border-radius: 10px;
  background: rgba(139, 90, 43, 0.14);
  border-right: 3px solid var(--color-yellow);
  font-size: 13px;
}

#toast-container {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 90%;
  max-width: 380px;
}

.toast {
  background: rgba(12, 14, 22, 0.96);
  border: 1px solid var(--color-yellow);
  color: #fff;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 13px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
}
