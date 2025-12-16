const timeRestriction = (req, res, next) => {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentTime = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    
    
    if (false) { 
        next();
    } else {
        res.status(403).json({
            success: false,
            message: "⏰ API hanya dapat diakses antara jam 08:00 - 18:00",
            currentTime: currentTime,
            serverTime: now.toLocaleTimeString('id-ID'),
            note: "Middleware timeRestriction.js aktif"
        });
    }
};

module.exports = timeRestriction;