const { PrismaClient } = require('@prisma/client')
const express = require("express");

const app = express();
const prisma = new PrismaClient();

// CORS middleware
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

app.use(express.json());

// Start server
app.listen(3001, () => {
    console.log('Server is running on port 3001')
    console.log('Prisma connected to MySQL database')
})

app.post("/contacts", async (req, res) => {
    try {
        const contact = await prisma.contacts.create({
            data: {
                fullname: req.body.fullname,
                phoneNo: req.body.phoneNo,
                email: req.body.email
            }
        });

        res.status(201).json({ message: "Contact created successfully", contact });

        // Display all contacts for debugging
        const allContacts = await prisma.contacts.findMany();
        console.log("Contacts table:");
        console.table(allContacts);
    } catch (error) {
        console.error("Error creating contact:", error);
        res.status(400).json({ error: "Failed to create contact. Phone number or email might already exist." });
    }
}
 )

app.get("/contacts", async (req, res) => {
    try {
        const contacts = await prisma.contacts.findMany();
        res.status(200).json(contacts);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
})

app.get("/contacts/:id", async (req, res) => {
    try {
        const contact = await prisma.contacts.findUnique({
            where: {
                id: parseInt(req.params.id)
            }
        });
        
        if (!contact) {
            return res.status(404).json({ error: "Contact not found" });
        }
        
        res.status(200).json(contact);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

//app.delete("/contacts/:id", async (req, res) => {
//     try {
//         await db.query(`DELETE FROM contacts WHERE id = ?`, [req.params.id]);
//         res.status(200).send("Contact deleted successfully");
//     } catch (err) {
//         console.error(err);
//         res.status(500).send("Server error");
//     }
// });

app.delete("/contacts/:id", async (req, res) => {
    try {
        const deletedContact = await prisma.contacts.delete({
            where: {
                id: parseInt(req.params.id)
            }
        });
        
        res.status(200).json({ message: "Contact deleted successfully", contact: deletedContact });
        
        // Display remaining contacts for debugging
        const allContacts = await prisma.contacts.findMany();
        console.log("Contacts table after deletion:");
        console.table(allContacts);
    } catch (error) {
        if (error.code === 'P2025') {
            res.status(404).json({ error: "Contact not found" });
        } else {
            console.error("Error deleting contact:", error);
            res.status(500).json({ error: "Server error" });
        }
    }
})

app.patch("/contacts/:id", async (req, res) => {
    try {
        const { fullname, phoneNo, email } = req.body;
        
        // Build update data object with only provided fields
        const updateData = {};
        if (fullname !== undefined) updateData.fullname = fullname;
        if (phoneNo !== undefined) updateData.phoneNo = phoneNo;
        if (email !== undefined) updateData.email = email;
        
        const updatedContact = await prisma.contacts.update({
            where: {
                id: parseInt(req.params.id)
            },
            data: updateData
        });
        
        res.status(200).json({ message: "Contact updated successfully", contact: updatedContact });
    } catch (error) {
        if (error.code === 'P2025') {
            res.status(404).json({ error: "Contact not found" });
        } else {
            console.error("Error updating contact:", error);
            res.status(500).json({ error: "Server error" });
        }
    }
});

