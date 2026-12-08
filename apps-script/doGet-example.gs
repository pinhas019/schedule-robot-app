/**
 * REQUIRED CHANGE in your Google Apps Script project (Code.gs).
 *
 * By default Google blocks Apps Script web apps from being shown inside
 * another site, so the installed app would show a blank screen.
 * Add the two lines marked "ADD" to the HtmlOutput your doGet() returns,
 * then: Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 * (Editing the existing deployment keeps the same /exec URL.)
 */
function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('index')   // or createTemplateFromFile('index').evaluate()
      .setTitle('Schedule Robot')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')        // ADD: proper mobile scaling
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);        // ADD: allow the app wrapper to show it
}

/**
 * OPTIONAL (recommended): add this to the bottom of your index.html in Apps Script.
 * It tells the app the schedule loaded, which hides the "Schedule not showing?" bar.
 *
 * <script>
 *   try { window.top.postMessage({ type: 'schedule-robot-ready' }, '*'); } catch (e) {}
 * </script>
 */
