// src/presentation/middlewares/errorHandler.js
function errorHandler(err, req, res, next) {
    console.error('Error:', err.message);
    
    // TODO: Handle different error types
    // - ValidationError → 400
    // - NotFoundError → 404
    // - ConflictError → 409
    // - Default → 500

    if (err.message && err.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({
            error: "ข้อมูลรหัสนักศึกษาหรืออีเมลนี้มีอยู่ในระบบแล้ว (Duplicate Data)"
        });
    }

    if (err.name === 'ValidationError') {
        return res.status(400).json({ error: err.message });
    }

    if (err.name === 'NotFoundError') {
        return res.status(404).json({ error: err.message });
    }

    if (err.name === 'ConflictError') {
        return res.status(409).json({ error: err.message });
    }

    res.status(500).json({
        error: err.message || 'Internal server error'
    });
}

module.exports = errorHandler;