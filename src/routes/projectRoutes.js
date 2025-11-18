const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const requireRole = require("../middleware/requireRole");

const {
  createProject,
  getMyProjects,
  getProjectById,
  getAllProjects,
  deleteProject
} = require("../controllers/projectController");

// PUBLIC USER — Create project
router.post("/", auth, requireRole("PUBLIC_USER", "ADMIN_USER", "SUPER_ADMIN"), createProject);

// PUBLIC USER — Get ONLY their own projects
router.get("/mine", auth, requireRole("PUBLIC_USER"), getMyProjects);

// PUBLIC + ADMIN — Get project by ID
router.get("/:id", auth, getProjectById);

// ADMIN ONLY — Get ALL projects
router.get("/", auth, requireRole("ADMIN_USER", "SUPER_ADMIN"), getAllProjects);

// ADMIN ONLY — Delete project
router.delete("/:id", auth, requireRole("ADMIN_USER", "SUPER_ADMIN"), deleteProject);

module.exports = router;
