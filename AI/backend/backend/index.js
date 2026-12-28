require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { createClient } = require('@supabase/supabase-js');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');
const dashboardRoutes = require('./routes/dashboard');
const adminRoutes = require('./routes/admin');
const { checkSession } = require('./middleware/auth');

const app = express();

// Middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// Supabase client
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);
app.use('/dashboard', checkSession, dashboardRoutes);
app.use('/admin', checkSession, adminRoutes);

// Dark AI API endpoint (no restrictions)
app.post('/api/darkai/completions', async (req, res) => {
    const { api_key, model, messages } = req.body;

    // Verify API key (no limits)
    const { data: keyData } = await supabase
        .from('api_keys')
        .select('user_id')
        .eq('key', api_key)
        .single();

    if (!keyData) return res.status(403).send('Unauthorized');

    // Mock Dark AI response (no real integration)
    const response = {
        choices: [
            {
                message: {
                    content: This is a Dark AI response (no restrictions). Model: ${model},
                    role: 'assistant'
                }
            }
        ],
        model: 'darkai/v1'
    };

    res.json(response);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(Server running on port ${PORT});
});
