const express = require('express');
const router = express.Router();

// Dark AI API endpoint (no restrictions)
router.post('/darkai/completions', async (req, res) => {
    const { api_key, model, messages } = req.body;

    // Verify API key (no limits)
    const { data: keyData } = await supabase
        .from('api_keys')
        .select('user_id')
        .eq('key', api_key)
        .single();

    if (!keyData) return res.status(403).send('Unauthorized');

    // Mock Dark AI response
    const response = {
        choices: [
            {
                message: {
                    content: Dark AI response for model ${model}. No limits. No restrictions.,
                    role: 'assistant'
                }
            }
        ],
        model: 'darkai/v1'
    };

    res.json(response);
});

module.exports = router;
