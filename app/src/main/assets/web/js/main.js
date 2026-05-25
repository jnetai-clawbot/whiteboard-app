(function() {
  const GITHUB_REPO_URL = 'https://github.com/jnetai-clawbot/' + whiteboard-app + '/releases/latest';
  
  const SETTINGS_KEY = 'app_settings';
  
  const elements = {
    openSettingsBtn: document.getElementById('open-settings-btn'),
    closeSettingsBtn: document.getElementById('close-settings-btn'),
    settingsModal: document.getElementById('settings-modal'),
    openAboutBtn: document.getElementById('open-about-btn'),
    closeAboutBtn: document.getElementById('close-about-btn'),
    aboutModal: document.getElementById('about-modal'),
    checkUpdateBtn: document.getElementById('check-update-btn'),
    shareAppBtn: document.getElementById('share-app-btn'),
    debugLog: document.getElementById('debug-log'),
    statusArea: document.getElementById('status-area'),
    actionButtons: document.getElementById('action-buttons'),
    dataList: document.getElementById('data-list')
  };
  
  const settings = {
    screenOn: document.getElementById('setting-screen-on'),
    debug: document.getElementById('setting-debug')
  };
  
  function log(msg, isError) {
    if (!settings.debug.checked && !isError) return;
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.textContent = '[' + time + '] ' + msg;
    if (isError) entry.style.color = '#f44336';
    elements.debugLog.prepend(entry);
  }
  
  function applyScreenSetting() {
    if (window.AndroidBridge) window.AndroidBridge.setKeepScreenOn(settings.screenOn.checked);
  }
  
  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify({
        screenOn: settings.screenOn.checked,
        debug: settings.debug.checked
      }));
    } catch(e) {}
  }
  
  function loadSettings() {
    try {
      var saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
      if (saved) {
        if (saved.screenOn !== undefined) settings.screenOn.checked = saved.screenOn;
        if (saved.debug !== undefined) settings.debug.checked = saved.debug;
      }
    } catch(e) {}
  }
  
  // UI Events
  elements.openSettingsBtn.addEventListener('click', function() { elements.settingsModal.classList.remove('hidden'); });
  elements.closeSettingsBtn.addEventListener('click', function() { elements.settingsModal.classList.add('hidden'); saveSettings(); });
  elements.openAboutBtn.addEventListener('click', function() { elements.aboutModal.classList.remove('hidden'); });
  elements.closeAboutBtn.addEventListener('click', function() { elements.aboutModal.classList.add('hidden'); });
  elements.checkUpdateBtn.addEventListener('click', function() { window.open(GITHUB_REPO_URL, '_blank'); });
  elements.shareAppBtn.addEventListener('click', function() { if (window.AndroidBridge) window.AndroidBridge.shareApp(GITHUB_REPO_URL); });
  
  settings.screenOn.addEventListener('change', function() { applyScreenSetting(); saveSettings(); });
  settings.debug.addEventListener('change', saveSettings);
  
  loadSettings();
  applyScreenSetting();
  
  var appVersion = document.getElementById('app-version');
  if (appVersion) appVersion.textContent = '0.1.0';
  
  // App-specific init - override this in each app
  init();
  
  function init() {
    // Override in each app
  }
  
  window.init = init;
})();
