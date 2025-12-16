const responseTimeMiddleware = (req, res, next) => {
    const start = Date.now();
    
    const originalSend = res.send;
    res.send = function(body) {
        const duration = Date.now() - start;
        console.log(`⏱️  [RESPONSE TIME] ${req.method} ${req.url} - ${duration}ms`);
        return originalSend.call(this, body);
    };
    
    next();
};

module.exports = responseTimeMiddleware;