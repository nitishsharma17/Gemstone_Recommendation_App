const bcrypt = require('bcryptjs');
const db = require('../db');
const { generateToken } = require('../middleware/auth');

// In-memory user storage for when DB is not available
const inMemoryUsers = new Map();
let nextUserId = 1;

async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Missing required fields: name, email, password' });
    }

    // Try DB first, fall back to memory
    if (process.env.DATABASE_URL) {
      try {
        const existingUser = await db.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
          return res.status(409).json({ error: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await db.query(
          'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
          [name, email, hashedPassword]
        );

        const user = result.rows[0];
        const token = generateToken(user);

        res.status(201).json({
          message: 'User created successfully',
          user: { id: user.id, name: user.name, email: user.email },
          token,
        });
        return;
      } catch (dbErr) {
        console.warn('DB signup failed, using in-memory:', dbErr.message);
      }
    }

    // In-memory fallback
    if (inMemoryUsers.has(email)) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = nextUserId++;
    const user = { id: userId, name, email, password: hashedPassword, created_at: new Date() };
    inMemoryUsers.set(email, user);

    const token = generateToken(user);
    res.status(201).json({
      message: 'User created successfully (demo mode)',
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    console.error('Signup error:', err.message);
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Missing email or password' });
    }

    // Try DB first
    if (process.env.DATABASE_URL) {
      try {
        const result = await db.query('SELECT id, name, email, password FROM users WHERE email = $1', [email]);
        if (result.rows.length > 0) {
          const user = result.rows[0];
          const passwordMatch = await bcrypt.compare(password, user.password);

          if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid email or password' });
          }

          const token = generateToken(user);
          res.json({
            message: 'Login successful',
            user: { id: user.id, name: user.name, email: user.email },
            token,
          });
          return;
        }
      } catch (dbErr) {
        console.warn('DB login failed, trying in-memory:', dbErr.message);
      }
    }

    // In-memory fallback
    const user = inMemoryUsers.get(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = generateToken(user);
    res.json({
      message: 'Login successful (demo mode)',
      user: { id: user.id, name: user.name, email: user.email },
      token,
    });
  } catch (err) {
    console.error('Login error:', err.message);
    next(err);
  }
}

async function getProfile(req, res, next) {
  try {
    const userId = req.user.id;

    // Try DB first
    if (process.env.DATABASE_URL) {
      try {
        const result = await db.query('SELECT id, name, email, created_at FROM users WHERE id = $1', [userId]);
        if (result.rows.length > 0) {
          res.json({ user: result.rows[0] });
          return;
        }
      } catch (dbErr) {
        console.warn('DB profile failed, trying in-memory:', dbErr.message);
      }
    }

    // In-memory fallback
    for (let user of inMemoryUsers.values()) {
      if (user.id === userId) {
        res.json({ user: { id: user.id, name: user.name, email: user.email, created_at: user.created_at } });
        return;
      }
    }

    res.status(404).json({ error: 'User not found' });
  } catch (err) {
    console.error('Profile error:', err.message);
    next(err);
  }
}

module.exports = { signup, login, getProfile };
