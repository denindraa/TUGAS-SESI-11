const authMiddleware = (req, res, next) => {
    const token = req.headers['token'] || req.headers['authorization'];
    
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Token diperlukan untuk akses"
        });
    }
    
    if (token !== "admin123") {
        return res.status(403).json({
            success: false,
            message: "Akses ditolak. Token tidak valid."
        });
    }
    
    next();
};

module.exports = authMiddleware;