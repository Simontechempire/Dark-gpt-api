const express = require('express');
const router = express.Router();
const { supabase } = require('../utils/supabase');

// Generate API key (no expiry, no restrictions)
router.post('/generate-key', async (req, res) => {
    const { user_id } = req.body;

    const key = crypto.randomBytes(32).toString('hex');
    const { data, error } = await supabase
        .from('api_keys')
        .insert({ user_id, key, provider: 'dark_ai' })
        .select()
        .single();

    if (error) return res.status(500).send(error.message);

    res.json({ key, provider: data.provider });
});

// List API keys
router.get('/api-keys', async (req, res) => {
    const { data, error } = await supabase
        .from('api_keys')
        .select('id, key, provider')
        .eq('user_id', req.session.user_id);

    if (error) return res.status(500).send(error.message);
    res.json(data);
});

module.exports = router;
