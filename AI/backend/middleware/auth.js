const { supabase } = require('../utils/supabase');

module.exports.checkSession = (req, res, next) => {
    if (!req.session.user_id) {
        return res.status(401).send('Unauthorized');
    }
    next();
};
