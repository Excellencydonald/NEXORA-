
const express = require("express");
const router = express.Router();

const { getDatabase } = require("../config/database");
const { hashPassword, verifyPassword } = require("../utils/password");
const { normalizeUsername, normalizeAnswer } = require("../utils/normalize");
const { createToken } = require("../utils/tokens");
const validate = require("../middleware/validate");
const { signupSchema, loginSchema } = require("../validators/auth");

router.post("/register", validate(signupSchema), async (req, res, next) => {
  const database = getDatabase();
  const client = await database.connect();

  try {
    const username = normalizeUsername(req.body.username);
    const passwordHash = await hashPassword(req.body.password);

    await client.query("BEGIN");

    const result = await client.query(
      `INSERT INTO public.users (username, password_hash)
       VALUES ($1, $2)
       RETURNING id, username, created_at`,
      [username, passwordHash]
    );

    const user = result.rows[0];

    for (const item of req.body.securityQuestions) {
      const answerHash = await hashPassword(
        normalizeAnswer(item.answer)
      );

      await client.query(
        `INSERT INTO public.recovery_questions
         (user_id, question_key, answer_hash)
         VALUES ($1, $2, $3)`,
        [user.id, item.question, answerHash]
      );
    }

    await client.query("COMMIT");

    const token = createToken(user);

    res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user,
      token
    });
  } catch (error) {
    await client.query("ROLLBACK");

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "That username is already taken."
      });
    }

    next(error);
  } finally {
    client.release();
  }
});

router.post("/login", validate(loginSchema), async (req, res, next) => {
  try {
    const username = normalizeUsername(req.body.username);

    const result = await getDatabase().query(
      `SELECT id, username, password_hash
       FROM public.users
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
