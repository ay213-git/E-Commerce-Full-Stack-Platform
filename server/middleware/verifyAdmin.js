module.exports = verifyAdmin
const verifyAdmin = (req, res, next) => {
    if (req.user?.roles !== "Admin")
        return res.status(403).send("user unauthorized!")
    next()
}

module.exports = verifyAdmin
