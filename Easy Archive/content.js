// content.js
// This content script provides fallback keyboard handling
// The main functionality is handled by the commands API in background.js

document.addEventListener('keydown', (event) => {
    // Check for Cmd+I (Mac) or Ctrl+I (Windows/Linux)
    if ((event.metaKey || event.ctrlKey) && event.key === 'i') {
      // Prevent default browser behavior (like opening developer tools)
      event.preventDefault();
      
      // Send message to background script to handle the archiving
      chrome.runtime.sendMessage({ action: 'archive-page' });
    }
  });
  
  // Listen for messages from background script
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'archive-page') {
      // Get current URL and navigate to archive.ph
      const currentUrl = window.location.href;
      const archiveUrl = `https://archive.ph/newest/${encodeURIComponent(currentUrl)}`;
      window.location.href = archiveUrl;
    }
  });