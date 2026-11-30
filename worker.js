
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // AI connection test
    if (url.pathname === "/api/ai-status") {
      return Response.json({
        success: true,
        ai_binding: Boolean(env.AI),
        message: env.AI
          ? "SRIER AI connected successfully"
          : "AI binding missing"
      });
    }

    // Serve website files
    return env.ASSETS.fetch(request);
  }
};
