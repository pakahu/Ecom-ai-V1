import { GoogleGenAI, Type } from "@google/genai";

export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || (process as any).env?.API_KEY });
};

export const analyzeProduct = async (
  input: { url?: string; imageBase64?: string; mimeType?: string },
  dialect: string
) => {
  const ai = getGeminiClient();
  const prompt = `Tu es un expert en marketing e-commerce pour les marchés arabophones.
Analyse ce produit et évalue son potentiel sur 8 critères (Demande, Concurrence, Marge, Effet Wow, Résolution de problème, Facilité d'expédition, Saisonnalité, Qualité perçue).
Donne un score global sur 100.
Rédige ton analyse en français, mais inclus des termes marketing clés dans le dialecte arabe suivant : ${dialect}.
Format de réponse souhaité : Markdown structuré avec des titres clairs et une liste à puces pour les 8 critères.`;

  let model = "gemini-3.1-pro-preview";
  let contents: any = prompt;
  let config: any = {};

  if (input.url) {
    model = "gemini-3-flash-preview";
    contents = `URL du produit : ${input.url}\n\n${prompt}`;
    config.tools = [{ googleSearch: {} }];
  } else if (input.imageBase64 && input.mimeType) {
    contents = {
      parts: [
        {
          inlineData: {
            data: input.imageBase64,
            mimeType: input.mimeType,
          },
        },
        { text: prompt },
      ],
    };
  }

  const response = await ai.models.generateContent({
    model,
    contents,
    config,
  });

  return response.text;
};

export const generateAngles = async (analysis: string, dialect: string) => {
  const ai = getGeminiClient();
  const prompt = `À partir de l'analyse de produit suivante, propose 4 à 5 angles publicitaires percutants adaptés au marché arabophone.
Rédige les angles en français, mais inclus des exemples de phrases d'accroche dans le dialecte arabe suivant : ${dialect}.

Analyse du produit :
${analysis}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
  });

  return response.text;
};

export const generateVideoScript = async (angles: string, dialect: string) => {
  const ai = getGeminiClient();
  const prompt = `À partir des angles marketing suivants, génère un script vidéo complet pour TikTok/Reels.
Le script doit inclure :
- Des hooks (accroches) visuels et textuels
- Le timing (durée de chaque scène)
- Les textes à l'écran (en dialecte ${dialect})
- La voix off (en dialecte ${dialect})
- Un storyboard descriptif (en français)

Angles marketing :
${angles}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
  });

  return response.text;
};

export const generateAdCopy = async (angles: string, dialect: string) => {
  const ai = getGeminiClient();
  const prompt = `À partir des angles marketing suivants, génère des copies publicitaires (Ad Copy) pour Meta Ads et TikTok Ads.
Inclus des variantes A/B pour chaque plateforme.
Rédige les copies en dialecte ${dialect}.
Ajoute une section "Compliance Checker" (en français) pour vérifier que les textes respectent les règles publicitaires de Meta et TikTok.

Angles marketing :
${angles}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
  });

  return response.text;
};

export const generateLandingPage = async (angles: string, dialect: string) => {
  const ai = getGeminiClient();
  const prompt = `À partir des angles marketing suivants, génère le texte complet d'une page de vente (Landing Page) optimisée pour la conversion.
La structure doit inclure : Titre principal, Sous-titre, Problème/Solution, Bénéfices, Preuve sociale (faux avis réalistes), FAQ, et Call-to-Action.
Rédige le contenu de la page de vente en dialecte ${dialect}.
Ajoute des notes de mise en page (en français) pour le designer.

Angles marketing :
${angles}`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
  });

  return response.text;
};

export const checkComplianceFast = async (text: string) => {
  const ai = getGeminiClient();
  const prompt = `Vérifie rapidement si ce texte publicitaire respecte les règles de Meta et TikTok (pas de promesses trompeuses, pas de contenu choquant, etc.). Réponds par "Conforme" ou "Non conforme" avec une brève explication.\n\nTexte :\n${text}`;
  
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: prompt,
  });

  return response.text;
};

export const generateImage = async (prompt: string, aspectRatio: string) => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image-preview",
    contents: {
      parts: [{ text: prompt }],
    },
    config: {
      imageConfig: {
        aspectRatio: aspectRatio,
        imageSize: "1K",
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Aucune image générée.");
};

export const editImage = async (imageBase64: string, mimeType: string, prompt: string) => {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [
        {
          inlineData: {
            data: imageBase64,
            mimeType: mimeType,
          },
        },
        { text: prompt },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType || "image/png"};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Aucune image générée.");
};

export const generateVideo = async (prompt: string, imageBase64: string, mimeType: string) => {
  const ai = getGeminiClient();
  let operation = await ai.models.generateVideos({
    model: "veo-3.1-fast-generate-preview",
    prompt: prompt || "Animate this product image",
    image: {
      imageBytes: imageBase64,
      mimeType: mimeType,
    },
    config: {
      numberOfVideos: 1,
      resolution: "720p",
      aspectRatio: "16:9",
    },
  });

  while (!operation.done) {
    await new Promise((resolve) => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) throw new Error("Aucune vidéo générée.");
  
  // We need to fetch the video using the API key
  const apiKey = process.env.GEMINI_API_KEY || (process as any).env?.API_KEY;
  const response = await fetch(downloadLink, {
    method: "GET",
    headers: {
      "x-goog-api-key": apiKey as string,
    },
  });
  
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
