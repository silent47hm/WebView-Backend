const { db } = require("../config/firebase");

// ============ CREATE PROJECT ============
exports.createProject = async (req, res) => {
  try {
    const { projectName, url, bundleId, appName } = req.body;

    if (!projectName || !url || !bundleId || !appName) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const project = {
      userId: req.user.userId,
      projectName,
      url,
      bundleId,
      appName,
      permissions: [],
      colors: {},
      iconPath: null,
      splashPath: null,
      keystorePath: null,
      apkPath: null,
      aabPath: null,
      status: "DRAFT",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const newProjectRef = await db.collection("projects").add(project);

    return res.json({
      message: "Project created",
      projectId: newProjectRef.id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============ GET MY PROJECTS (PUBLIC USER ONLY) ============
exports.getMyProjects = async (req, res) => {
  try {
    const snapshot = await db
      .collection("projects")
      .where("userId", "==", req.user.userId)
      .orderBy("createdAt", "desc")
      .get();

    const projects = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============ GET PROJECT BY ID ============
exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const doc = await db.collection("projects").doc(id).get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Project not found" });
    }

    const project = doc.data();

    // Public user can only access their own project
    if (req.user.role === "PUBLIC_USER" && project.userId !== req.user.userId) {
      return res.status(403).json({ error: "Not allowed" });
    }

    return res.json({ id: doc.id, ...project });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============ GET ALL PROJECTS (ADMIN) ============
exports.getAllProjects = async (req, res) => {
  try {
    const snapshot = await db.collection("projects").orderBy("createdAt", "desc").get();

    const projects = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============ DELETE PROJECT (ADMIN) ============
exports.deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    await db.collection("projects").doc(id).delete();

    return res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
