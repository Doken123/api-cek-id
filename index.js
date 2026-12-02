export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    
    if (req.method === "OPTIONS") return res.status(200).end();

    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "ID kosong, BANGSAT!" });

    try {
        // PAKE API GRATIS DARI SIAMBHAU (Player Info FREE)
        const response = await fetch(`http://siambhau69.eu.cc/freefireinfo/bhau?uid=${id}&region=ID&key=YOUR_KEY`);
        
        if (!response.ok) throw new Error(`API Error: ${response.status}`);
        
        const data = await response.json();
        return res.status(200).json(data);

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}
