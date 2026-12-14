import express from 'express';
import { supabase } from '../config/supabase.js';

const router = express.Router();

// POST admin login validation
router.post('/admin-login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password required' });
    }

    // Query Supabase admins table
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .ilike('username', username)
      .eq('password', password)
      .single();

    if (error || !data) {
      // Fallback check for initial setup
      if (username.toLowerCase() === 'ammar' && password === 'Ammar 786') {
        return res.json({
          success: true,
          admin: {
            username: 'Ammar',
            full_name: 'Muhammad Ammar Aziz',
            role: 'admin'
          }
        });
      }
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }

    res.json({
      success: true,
      admin: {
        username: data.username,
        full_name: data.full_name,
        role: data.role
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST change admin password
router.post('/change-password', async (req, res) => {
  try {
    const { username, newPassword } = req.body;

    if (!newPassword || newPassword.trim().length < 4) {
      return res.status(400).json({ success: false, message: 'New password must be at least 4 characters long' });
    }

    // Update password in Supabase database
    const { data, error } = await supabase
      .from('admins')
      .update({ password: newPassword })
      .ilike('username', username || 'Ammar')
      .select();

    if (error) throw error;

    res.json({ success: true, message: 'Admin password updated successfully in Supabase database' });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
