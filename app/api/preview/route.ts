import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";

const stylePrompts: Record<string, string> = {
  oil: "oil painting on canvas, thick impasto brushstrokes, rich warm colors, masterpiece quality, painterly texture, highly detailed artwork",
  watercolor: "watercolor painting, soft transparent washes, delicate bleeding colors, artistic paper texture, professional illustration",
  acrylic: "acrylic painting, bold vibrant colors, textured brushwork, contemporary fine art, expressive and dynamic",
  charcoal: "charcoal drawing, detailed pencil sketch, dramatic black and white shading, fine art, expressive line work",
  impressionist: "impressionist oil painting in the style of Monet, loose visible brushstrokes, dappled light, vibrant dabs of color, atmospheric",
  digital: "digital illustration, clean crisp lines, vibrant colors, modern digital art, professional concept art quality",
};

export async function POST(req: NextRequest) {
  const apiToken = process.env.REPLICATE_API_TOKEN;
  if (!apiToken) {
    return NextResponse.json(
      { error: "REPLICATE_API_TOKEN is not set. Add it to .env.local." },
      { status: 500 }
    );
  }

  let body: { image?: string; style?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { image, style } = body;
  if (!image || !style) {
    return NextResponse.json({ error: "Missing image or style" }, { status: 400 });
  }

  const prompt = stylePrompts[style] ?? stylePrompts.oil;
  const replicate = new Replicate({ auth: apiToken });

  try {
    // Uses stability-ai/stable-diffusion img2img.
    // Swap the model version for any other Replicate img2img model you prefer.
    const output = await replicate.run(
      "stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb0ad325533df9992a3d4d9b2",
      {
        input: {
          image,
          prompt: `${prompt}, professional artwork, museum quality, no watermarks`,
          negative_prompt:
            "blurry, low quality, distorted, deformed, ugly, bad anatomy, watermark, signature, text",
          image_strength: 0.4,
          guidance_scale: 7.5,
          num_inference_steps: 50,
          width: 768,
          height: 768,
        },
      }
    );

    const imageUrl = Array.isArray(output) ? output[0] : output;
    return NextResponse.json({ imageUrl });
  } catch (err) {
    console.error("Replicate API error:", err);
    const msg = err instanceof Error ? err.message : "AI generation failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
