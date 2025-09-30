export async function generateScenes(dreamText) {
  const response = await fetch(
    "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
    {
      headers: { 
        Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify({ 
        inputs: `Based on the following dream, break it down into 3-4 distinct visual scenes. For each scene, provide a short, descriptive title and a detailed visual description suitable for an image generation AI.

Dream: "${dreamText}"

Format your response as:
Scene 1: [Title] - [Description]
Scene 2: [Title] - [Description]
...`
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Hugging Face API failed with status ${response.status}`);
  }

  const result = await response.json();
  return result[0]?.generated_text || "Could not generate scenes from the dream.";
}