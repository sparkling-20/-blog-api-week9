const UserModel = require("../model/user.model");
const Joi = require("joi");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const signupSchema = Joi.object({
name: Joi.string().min(2).required(),
email: Joi.string().email().required(),
password: Joi.string().min(6).required()
});

const loginSchema = Joi.object({
email: Joi.string().email().required(),
password: Joi.string().required()
});

// Register a new user
const registerUser = async (req, res) => {
try {
const { error, value } = signupSchema.validate(req.body);

if (error) {  
  return res.status(400).json({  
    message: error.details[0].message  
  });  
}  

const { name, email, password } = value;  

const existingUser = await UserModel.findOne({ email });

if (existingUser) {
return res.status(400).json({
message: "User already exists"
});
}

const salt = await bcrypt.genSalt(12);  
const hashedPassword = await bcrypt.hash(password, salt);  

const user = await UserModel.create({  
  name,  
  email,  
  password: hashedPassword  
});  

return res.status(201).json({  
  message: "User registered successfully",  
  user: {  
    id: user._id,  
    name: user.name,  
    email: user.email  
  }  
});

} catch (error) {
return res.status(500).json({
message: "Registration failed",
error: error.message
});
}
};
// Log in an existing user
const loginUser = async (req, res) => {
try {
const { error, value } = loginSchema.validate(req.body);

if (error) {  
  return res.status(400).json({  
    message: error.details[0].message  
  });  
}  

const { email, password } = value;  

const user = await UserModel.findOne({ email });  

if (!user) {  
  return res.status(401).json({  
    message: "Invalid email or password"  
  });  
}  

const isPasswordValid = await bcrypt.compare(  
  password,  
  user.password  
);  

if (!isPasswordValid) {  
  return res.status(401).json({  
    message: "Invalid email or password"  
  });  
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not configured");
}

const token = jwt.sign(
{ userId: user._id },
process.env.JWT_SECRET,
{ expiresIn: "7d" }
);

return res.status(200).json({  
  message: "Login successful",  
  user: {  
    id: user._id,  
    name: user.name,  
    email: user.email  
  },  
  token  
});

} catch (error) {
return res.status(500).json({
message: "Login failed",
error: error.message
});
}
};

module.exports = {
registerUser,
loginUser
};