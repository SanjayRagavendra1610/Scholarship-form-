export async function invokeNetlifyHandler(request, handler) {
  const url = new URL(request.url);
  const body = ["GET", "HEAD"].includes(request.method.toUpperCase())
    ? null
    : await request.text();
  const headers = Object.fromEntries(request.headers.entries());
  const clientIp = request.headers.get("x-vercel-forwarded-for")
    || request.headers.get("x-forwarded-for")
    || "";
  if (clientIp) headers["x-nf-client-connection-ip"] = clientIp.split(",")[0].trim();

  const event = {
    httpMethod: request.method.toUpperCase(),
    headers,
    body,
    isBase64Encoded: false,
    path: url.pathname,
    rawUrl: request.url,
    queryStringParameters: Object.fromEntries(url.searchParams.entries()),
  };

  const result = await handler(event);
  const status = result.statusCode || 200;
  const responseBody = [204, 205, 304].includes(status) ? null : result.body ?? null;
  return new Response(responseBody, {
    status,
    headers: result.headers,
  });
}
