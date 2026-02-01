/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run "npm run dev" in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run "npm run deploy" to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env) {
    if (request.method === "POST") {
      const body = await request.json();
      const feedback = body.content || "No feedback provided";

      const aiResult = await env.AI.run(
        "@cf/meta/llama-3-8b-instruct",
        {
          messages: [
            {
              role: "system",
              content:
                "Summarize the feedback in one sentence and classify sentiment as Positive, Neutral, or Negative."
            },
            {
              role: "user",
              content: feedback
            }
          ]
        }
      );

      const result = {
        original: feedback,
        summary: aiResult.response,
        createdAt: new Date().toISOString()
      };

      await env.FEEDBACK_KV.put(
        crypto.randomUUID(),
        JSON.stringify(result)
      );

      return new Response(JSON.stringify(result), {
        headers: { "Content-Type": "application/json" }
      });
    }

    return new Response(
      "Feedback Analyzer is running. Send a POST request with JSON { \"content\": \"...\" } to analyze feedback.",
      { headers: { "Content-Type": "text/plain" } }
    );
  }
};



