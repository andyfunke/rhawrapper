/** Re-export shared validators for the Pages Function bundle (esbuild follows into src/). */
export {
  BUG_REPORT_MAX_BYTES,
  validateBugReportBody,
  type BugReportBody,
  type BugReportVersions,
  type BugReportValidation,
} from '../../src/tier1/bugReport';
