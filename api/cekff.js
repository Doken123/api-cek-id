export default async function handler(req, res) {
    // Set header CORS biar bisa diakses dari frontend
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    
    // Handle preflight request
    if (req.method === "OPTIONS") {
        return res.status(200).end();
    }

    // Ambil parameter ID dari URL
    const { id } = req.query;
    if (!id) {
        return res.status(400).json({ error: "Parameter ID kosong, BANGSAT!" });
    }

    try {
        // Nembak API Prince (bisa diganti nanti kalo mau pake API lain)
        const response = await fetch(`https://princeffinfoapi.vercel.app/get_player_data/${id}?key=PRINCE-1-M-FREE`);
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
