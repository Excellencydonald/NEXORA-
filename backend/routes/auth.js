
const express = require("express");
const router = express.Router();

const { query } = require("../config/database");
const { hashPassword, verifyPassword } = require("../utils/password");
const { normalizeUsername } = require("../utils/normalize");
const { createToken } = require("../utils/tokens");
const validate = require("../middleware/validate");
const { signupSchema, loginSchema } = require("../validators/auth");

router.post("/register", validate(signupSchema), async (req, res, next) => {
  try {
    const username = normalizeUsername(req.body.username);
    const passwordHash = await hashPassword(req.body.password);

    const result = await query(
      `INSERT INTO users (username, password_hash)
       VALUES ($1, $2)
       RETURNING id, username, created_at`,
      [username, passwordHash]
    );

    const user = result.rows[0];
    const token = createToken(user);

    res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user,
      token
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "That username is already taken."
      });
    }

    next(error);
  }
});

router.post("/login", validate(loginSchema), async (req, res, next) => {
  try {
    const username = normalizeUsername(req.body.username);

    const result = await query(
      `SELECT id, username, password_hash
       FROM users
       WHERE username = $1`,
      [username]
    );

    const user = result.rows[0];

    if (!user || !(await verifyPassword(req.body.password, user.password_hash))) {
      return res.status(401).json({
        success: false,
        message: "Incorrect username or password."
      });
    }

    const token = createToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      user: {
        id: user.id,
        username: user.username
      },
      token
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
