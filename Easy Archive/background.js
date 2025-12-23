// background.js
chrome.commands.onCommand.addListener(async (command) => {
    if (command === "archive-page") {
      try {
        // Get the active tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (tab && tab.url) {
          // Construct the archive.ph URL with the current URL appended
          const archiveUrl = `https://archive.ph/newest/${encodeURIComponent(tab.url)}`;
          
          // Navigate to the archive URL in the same tab
          await chrome.tabs.update(tab.id, { url: archiveUrl });
        }
      } catch (error) {
        console.error('Error archiving page:', error);
      }
    }
  });