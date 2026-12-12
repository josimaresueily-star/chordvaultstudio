export async function onRequest(context) {
  const country = context.request.cf?.country || "US";
  return Response.json({ country });
}
