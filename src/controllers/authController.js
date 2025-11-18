const bcrypt = require("bcryptjs");
const { db } = require("../config/firebase");
const { generateToken } = require("../utils/jwt");

// REGISTER (PUBLIC)
exports.register = async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const userRef = db.collection("users");
    const existing = await userRef.where("email", "==", email).get();

    if (!existing.empty)
      return res.status(400).json({ error: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);

    const user = {
      name,
      email,
      password: hash,
      role: "PUBLIC_USER",
      createdAt: new Date(),
    };

    const newUser = await userRef.add(user);

    return res.json({
      message: "User registered successfully",
      userId: newUser.id,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADMIN REGISTER (SUPER_ADMIN ONLY)
exports.adminRegister = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const user = {
      name,
      email,
      password: hash,
      role: role || "ADMIN_USER",
      createdAt: new Date(),
    };

    const newUser = await db.collection("users").add(user);

    return res.json({
      message: "Admin user created",
      userId: newUser.id,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const users = await db.collection("users").where("email", "==", email).get();

    if (users.empty)
      return res.status(400).json({ error: "Invalid email" });

    const userDoc = users.docs[0];
    const user = userDoc.data();

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ error: "Invalid password" });

    const token = generateToken({
      id: userDoc.id,
      email: user.email,
      role: user.role,
    });

    return res.json({
      message: "Login successful",
      token,
      role: user.role,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
