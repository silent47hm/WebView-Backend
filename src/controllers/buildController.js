const { db } = require("../config/firebase");
const axios = require("axios");

// URL where Python builder runs (Cloud Run or VM)
const PYTHON_BUILDER_URL = process.env.PYTHON_BUILDER_URL;

// ============ TRIGGER APK BUILD ============
exports.triggerApkBuild = async (req, res) => {
  try {
    const projectId = req.params.id;

    // Update project status to BUILDING
    await db.collection("projects").doc(projectId).update({
      status: "BUILDING",
      updatedAt: new Date()
    });

    // Send build job to Python service
    await axios.post(`${PYTHON_BUILDER_URL}/build-apk`, { projectId });

    return res.json({ message: "APK build started", projectId });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============ TRIGGER AAB BUILD ============
exports.triggerAabBuild = async (req, res) => {
  try {
    const projectId = req.params.id;

    await db.collection("projects").doc(projectId).update({
      status: "BUILDING",
      updatedAt: new Date()
    });

    await axios.post(`${PYTHON_BUILDER_URL}/build-aab`, { projectId });

    return res.json({ message: "AAB build started", projectId });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============ GET BUILD STATUS ============
exports.getBuildStatus = async (req, res) => {
  try {
    const doc = await db.collection("projects").doc(req.params.id).get();

    if (!doc.exists)
      return res.status(404).json({ error: "Project not found" });

    return res.json(doc.data());

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
