import express from 'express';
import Role from '../models/Role.js';
const router = express.Router();

// GET /api/roles - list all roles
router.get('/roles', async (req, res) => {
  try {
    const roles = await Role.find();
    res.json({ ok: true, roles });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// POST /api/roles - create a new role
router.post('/roles', async (req, res) => {
  // Accept both 'desc' and 'description' for flexibility
  const { title, description, desc } = req.body;
  console.log(req.body);
  const finalDescription = description || desc;
  if (!title || !finalDescription) {
    return res.status(400).json({ ok: false, error: 'Title and description are required.' });
    

  }
  try {
    const role = await Role.create({ title, description: finalDescription });
    res.status(201).json({ ok: true, role });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});
// insert many books at a time 
router.post("/add-multiple-roles", async (req, res) => {
    try {
        // const { id } = req.headers;

        // // Check if the user is an admin
        // const person = await User.findById(id);
        // if (person.role !== "admin") {
        //     return res.status(400).json({ message: "You don't have access to perform admin tasks" });
        // }

        // Ensure req.body is an array
        if (!Array.isArray(req.body)) {
            return res.status(400).json({ message: "Expected an array of books" });
        }

        // Insert multiple books at once
        const RolesMany = await Role.insertMany(req.body);

        console.log("Books added:", RolesMany);
        res.status(200).json({ message: "Books added successfully", RolesMany });

    } catch (error) {
        console.error("Error adding books:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});



export default router;
