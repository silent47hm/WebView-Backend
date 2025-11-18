const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");
const upload = require("../middleware/upload");

const {
  uploadIcon,
  uploadSplash,
  updatePermissions,
  updateColors,
  uploadKeystore,
  autoKeystore
} = require("../controllers/projectConfigController");

// ICON
router.post(
  "/:id/app-icon",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  upload.single("icon"),
  uploadIcon
);

// SPLASH
router.post(
  "/:id/splash",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  upload.single("splash"),
  uploadSplash
);

// PERMISSIONS
router.put(
  "/:id/permissions",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  updatePermissions
);

// COLORS
router.put(
  "/:id/colors",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  updateColors
);

// KEYSTORE UPLOAD
router.post(
  "/:id/keystore-upload",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  upload.single("keystore"),
  uploadKeystore
);

// AUTO GENERATE (Python builder will handle real generation)
router.post(
  "/:id/keystore-auto",
  auth,
  requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"),
  autoKeystore
);

module.exports = router;
