const express = require('express');
const bcrypt = require('bcrypt');
const { supabase } = require('../utils/supabase');

const router = express.Router();

// Register user (no verification)
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const { data, error } = await supabase
        .from('users')
        .insert({ username, email, password_hash: hashedPassword })
        .select()
        .single();

    if (error) return res.status(500).send(error.message);
    res.json(data);
});

// Login user
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const { data, error } = await supabase
        .from('users')
        .select('id, username')
        .eq('email', email)
        .single();

    if (error || !data) return res.status(401).send('Invalid credentials');
    const validPassword = await bcrypt.compare(password, data.password_hash);
    if (!validPassword) return res.status(401).send('Invalid credentials');

    res.json({ id: data.id, username: data.username });
});

module.exports = router;
