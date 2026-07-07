import { OAuth2Client } from 'google-auth-library';
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req, res) => {
    const { token } = req.body;
    try {
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        });
        const payload = ticket.getPayload();
        
        // Aquí buscas al usuario en tu base de datos (PostgreSQL/Prisma)
        // const user = await prisma.user.findUnique({ where: { email: payload.email } });
        
        res.status(200).json({ message: "Login exitoso", user: payload });
    } catch (error) {
        res.status(401).json({ message: "Token inválido" });
    }
};