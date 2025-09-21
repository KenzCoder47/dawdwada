import express from "express";

const app = express();
const PORT = 3000;

// Lua code to run in Roblox
const luaCode = `game:GetService("Players").LocalPlayer:Kick("You have been banned from the game!")`;

// Route for Roblox script
app.get("/script.lua", (req, res) => {
    const userAgent = req.headers["user-agent"] || "";

    if (userAgent.includes("Roblox")) {
        res.setHeader("Content-Type", "text/plain");
        res.send(luaCode);
    } else {
        // Send completely blank response for browsers
        res.send("");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
