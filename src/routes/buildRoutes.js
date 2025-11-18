const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");

const { triggerApkBuild, triggerAabBuild, getBuildStatus } = require("../controllers/buildController");

// Build APK
router.post(
  "/:id/build-apk",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  triggerApkBuild
);

// Build AAB
router.post(
  "/:id/build-aab",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  triggerAabBuild
);

// Check build status
router.get(
  "/:id/status",
  auth,
  getBuildStatus
);

module.exports = router;
