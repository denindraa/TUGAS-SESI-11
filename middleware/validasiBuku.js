const validasiBuku = (req, res, next) => {
    const { judul, penulis } = req.body;

    if (!judul || !penulis) {
        return res.status(400).json({
            success: false,
            message: "Judul dan penulis buku wajib diisi"
        });
    }

    if (judul.trim().length === 0) {
        return res.status(400).json({
            success: false,
            message: "Judul buku tidak boleh kosong"
        });
    }
    
    if (penulis.trim().length === 0) {
        return res.status(400).json({
            success: false,
            message: "Penulis buku tidak boleh kosong"
        });
    }
    
    next();
};

module.exports = validasiBuku;