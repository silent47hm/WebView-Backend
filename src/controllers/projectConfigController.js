const { db } = require("../config/firebase");
const { uploadToStorage } = require("../utils/storage");

// ========== UPLOAD ICON ==========
exports.uploadIcon = async (req, res) => {
  try {
    const projectId = req.params.id;

    if (!req.file)
      return res.status(400).json({ error: "No icon uploaded" });

    const destination = `projects/${projectId}/icon.png`;

    const iconUrl = await uploadToStorage(
      req.file.buffer,
      destination,
      req.file.mimetype
    );

    await db.collection("projects").doc(projectId).update({
      iconPath: iconUrl,
      updatedAt: new Date()
    });

    return res.json({ message: "Icon uploaded", iconUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========== UPLOAD SPLASH ==========
exports.uploadSplash = async (req, res) => {
  try {
    const projectId = req.params.id;

    if (!req.file)
      return res.status(400).json({ error: "No splash image uploaded" });

    const destination = `projects/${projectId}/splash.png`;

    const splashUrl = await uploadToStorage(
      req.file.buffer,
      destination,
      req.file.mimetype
    );

    await db.collection("projects").doc(projectId).update({
      splashPath: splashUrl,
      updatedAt: new Date()
    });

    return res.json({ message: "Splash uploaded", splashUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========== UPDATE PERMISSIONS ==========
exports.updatePermissions = async (req, res) => {
  try {
    const projectId = req.params.id;

    await db.collection("projects").doc(projectId).update({
      permissions: req.body.permissions,
      updatedAt: new Date()
    });

    return res.json({ message: "Permissions updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========== UPDATE COLORS ==========
exports.updateColors = async (req, res) => {
  try {
    const projectId = req.params.id;

    await db.collection("projects").doc(projectId).update({
      colors: req.body,
      updatedAt: new Date()
    });

    return res.json({ message: "Colors updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========== UPLOAD KEYSTORE ==========
exports.uploadKeystore = async (req, res) => {
  try {
    const projectId = req.params.id;

    if (!req.file)
      return res.status(400).json({ error: "No keystore uploaded" });

    const destination = `projects/${projectId}/keystore.jks`;

    const keystoreUrl = await uploadToStorage(
      req.file.buffer,
      destination,
      "application/octet-stream"
    );

    await db.collection("projects").doc(projectId).update({
      keystorePath: keystoreUrl,
      updatedAt: new Date()
    });

    return res.json({ message: "Keystore uploaded", keystoreUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ========== AUTO KEYSTORE ==========
exports.autoKeystore = async (req, res) => {
  try {
    const projectId = req.params.id;

    // The Python build service will actually create the keystore
    await db.collection("projects").doc(projectId).update({
      keystorePath: "AUTO_GENERATE",
      updatedAt: new Date()
    });

    return res.json({ message: "Keystore will be auto-generated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
