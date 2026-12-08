// The Google Apps Script web app this mobile/web app wraps.
// Change this if you redeploy the script and get a new /exec URL.
window.APP_CONFIG = {
  appUrl: "https://script.google.com/macros/s/AKfycbyIOlqqufT31EBJXfWyF_maNbMJ4jqAOk6R48cHx6X12HiYB8gH244ByoPgSYUcFyvWLg/exec",
  appName: "Schedule Robot",
  // "direct": the installed app opens the schedule straight away (works with no Apps Script changes).
  // "embed":  show the schedule inside the app – only works if doGet() uses
  //           .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
  mode: "direct"
};
