export default async function handler(req, res) {
    // Set CORS biar bisa diakses dari frontend lo
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    
    if (req.method === "OPTIONS") return res.status(200).end();

    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "ID kosong, BANGSAT!" });

    try {
        // 1. Tembak /health dulu buat bangunin server Render (anti lemot)
        await fetch("https://auraffxserverinfocheckerapi.onrender.com/health").catch(() => {});
        
        // 2. Baru tembak endpoint player
        const response = await fetch(`https://auraffxserverinfocheckerapi.onrender.com/api/player?uid=${id}`);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
