import jwt from 'jsonwebtoken';

export const generateToken = (userId, res) => {
    const payload = { id: userId };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });

    // set to cookie 
    res.cookie('jwt', token, {
        httpOnly: true, // to prevent XSS attacks
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict', // to prevent CSRF attacks
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })

    return token;
}