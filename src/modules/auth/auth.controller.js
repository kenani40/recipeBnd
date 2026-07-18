import * as authService from './auth.service.js';

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newUser = await authService.registerUser(name, email, password);
    return res.status(201).json({
      message: 'User registered successfully',
      data: newUser,
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const result = await authService.loginUser(email, password);
    return res.status(200).json({
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
}