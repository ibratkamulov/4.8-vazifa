const { read_file, write_file } = require("../fs/dataTransformer");
const bcrypt = require("bcryptjs");
const uuid = require("uuid");

const createAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validatsiya
    if (!username || !email || !password) {
      return res.status(400).json({ 
        msg: "username, email, password are required!" 
      });
    }

    // Email formati tekshirish
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ msg: "Invalid email format" });
    }

    // Password uzunligi tekshirish
    if (password.length < 6) {
      return res.status(400).json({ 
        msg: "Password must be at least 6 characters" 
      });
    }

    const fileData = read_file("users.json");
    
    // Email mavjudligini tekshirish
    const existingEmail = fileData.find((item) => item.email === email);
    if (existingEmail) {
      return res.status(409).json({ msg: "Email already exists" });
    }

    // Passwordni hashlash
    const hashedPassword = await bcrypt.hash(password, 8);

    // Yangi admin qo'shish
    fileData.push({
      id: uuid.v4(),
      username,
      email,
      role: "admin",
      password: hashedPassword
    });

    write_file("users.json", fileData);

    res.status(201).json({ msg: "Admin created successfully!" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const deleteAdmin = (req, res) => {
  try {
    const { id } = req.params;

    let fileData = read_file("users.json");
    
    // Adminni topish
    const existingUser = fileData.find(
      (item) => item.id === id && item.role === "admin"
    );

    if (!existingUser) {
      return res.status(404).json({ msg: "Admin not found" });
    }

    // Adminni o'chirish
    fileData = fileData.filter((user) => user.id !== id);
    
    write_file("users.json", fileData);

    res.json({ msg: "Admin deleted successfully!" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, password } = req.body;

    const fileData = read_file("users.json");
    
    // Adminni topish
    const index = fileData.findIndex(
      (user) => user.id === id && user.role === "admin"
    );

    if (index === -1) {
      return res.status(404).json({ msg: "Admin not found" });
    }

    // Username yangilash
    if (username) {
      fileData[index].username = username;
    }

    // Email yangilash va dublikatsiyani tekshirish
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ msg: "Invalid email format" });
      }

      const emailExists = fileData.find(
        (user) => user.email === email && user.id !== id
      );
      
      if (emailExists) {
        return res.status(409).json({ msg: "Email already exists" });
      }
      
      fileData[index].email = email;
    }

    // Password yangilash
    if (password) {
      if (password.length < 6) {
        return res.status(400).json({ 
          msg: "Password must be at least 6 characters" 
        });
      }
      
      const hashedPassword = await bcrypt.hash(password, 8);
      fileData[index].password = hashedPassword;
    }

    write_file("users.json", fileData);

    res.json({ msg: "Admin updated successfully!" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

const getAllAdmins = (req, res) => {
  try {
    const fileData = read_file("users.json");
    
    // Faqat adminlarni olish
    const admins = fileData.filter((item) => item.role === "admin");
    
    // Passwordlarni olib tashlash (xavfsizlik uchun)
    const adminsWithoutPasswords = admins.map(({ password, ...admin }) => admin);

    res.json(adminsWithoutPasswords);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

module.exports = {
  createAdmin,
  deleteAdmin,
  updateAdmin,
  getAllAdmins
};