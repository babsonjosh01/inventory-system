const User = require ('../models/userModel')
const bcrypt = require ('bcrypt')
const jwt = require ('jsonwebtoken')


module.exports = {

    createUser : async (req, res) => {
        try{
            const {name, password, email, role, phone} = req.body

            if(!name || !email || !password){
                 return res.status(400).json({ message: 'Name, email and password are required' });
            }


            const existingEmail = await User.findOne({ email })
            if (existingEmail){
                return res.status(400).json({message : "User with email already exists"})
            }
              if (phone) {
            const existingPhone = await User.findOne({ phone });
            if (existingPhone) {
                return res.status(400).json({ message: 'User with same phone number already exists' });
            }
        }
            const passwordHash = await bcrypt.hash(password, 10)

               const userRole = role === 'admin' ? 'salesperson' : role;

            const user = await User.create({
                name ,
                password : passwordHash,
                email ,
                role : userRole,
                phone
            });
            res.status(201).json({ 
                message : "user created successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone
            }
            });


        } catch (err) {
            res.status(500).json({ message : err.message })
        }
    

},


    login : async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

         const subject = "New Login Alert";
            const message = `
              <h3>Hey ${user.name} 🚀</h3>
              <p>We just noticed a login into your accout:</p>
              <ul>
                <li><strong>Location:</strong> Ikeja Lagos</li>
                <li><strong>Device:</strong> Chrome 8.5</li>
              </ul>
            <p>Thank you for banking with us</p>
            `;
        
            //   await sendEmail(user.email, subject, message);

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    }

}