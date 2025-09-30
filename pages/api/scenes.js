import { generateScenes } from "../../lib/huggingface";

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { dream } = req.body;

  if (!dream) {
    return res.status(400).json({ message: 'Dream text is required.' });
  }

  try {
    const scenes = await generateScenes(dream);
    res.status(200).json({ scenes });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
}