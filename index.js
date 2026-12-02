export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    
    if (req.method === "OPTIONS") return res.status(200).end();

    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "ID kosong, BANGSAT!" });

    try {
        // PAKE API INI (GA BUTUH API KEY)
        const response = await fetch(`https://freefireinfo-zy9l.onrender.com/api/v1/player-profile?uid=${id}&server=ID`);
        
        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        
        const data = await response.json();
        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
