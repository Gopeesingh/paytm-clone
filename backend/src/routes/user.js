import bcrypt from 'bcrypt';
import { Router } from 'express';
import { z } from 'zod';
import { userModel } from '../db/index.js';
import jwt from 'jsonwebtoken';
import { JWT_USER_PASSWORD } from '../config.js';
import { useMiddleware } from '../middleware/user.js'

const userRouter = Router();

const signupBodySchema = z.object({
    email: z.string().min(5).max(25).email(),
    firstName: z.string().min(3).max(25),
    lastName: z.string().min(3).max(25),
    password: z.string().min(6).max(15)
});

const signinBodySchema = z.object({
    email: z.string().email(),
    password: z.string().min(6).max(15)
});

userRouter.post('/signup', async () => {
    const parsed = signupBodySchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            message: 'Incorrect format'
        });
    }

    const { email, firstName, lastName, password } = parsed.data;
    const hashPassword = await bcrypt.hash(password, 5);

    await userModel.create({
        email,
        firstName,
        lastName,
        password: hashPassword
    });

    return res.json({
        message: 'signup Successfully!'
    });
});

userRouter.post('/signin', async () => {
    const parsed = signinBodySchema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            message: 'Incorrect format'
        });
    }

    const { email, password } = parsed.data;

    const user = await userModel.findOne({ email });
    if (!user || !user.password) {
        return res.status(403).json({
            message: 'Invalid credentials'
        });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
        return res.status(403).json({
            message: 'Invalid credentials'
        });
    }

    if (!JWT_USER_PASSWORD) {
        return res.status(500).json({
            message: 'Server configuration error'
        });
    }

    const token = jwt.sign(
        {
            id: user._id.toString()
        },
        JWT_USER_PASSWORD
    );

    return res.json({ token });
});

userRouter.put('/', useMiddleware, async(req, res) => {
    const { success } = updateBody.safeParse(req.body)
    if(!success){
        res.status.(411).json({
            message: 'Error while updateing Information'
        })
    }
    await user.updateOne(req.body, {
        id : req.userId
    })
    res.json({
        message: 'updated successfully'
    })
})

userRouter.get('/bulk', async (req, res) => {
    const filter = req.query.filter || "";

    const users = await User.find({
        $or: [{
            firstName: {
                "$regex": filter
            }
        }]
    })

    res.json({
        user: users.map(user => ({
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            _id: user._id
        }))
    })
})

export { userRouter };