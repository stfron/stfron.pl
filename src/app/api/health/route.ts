/** Liveness probe used by the Docker HEALTHCHECK and the deploy script. */
export function GET() {
  return Response.json({ status: 'ok' }, { headers: { 'Cache-Control': 'no-store' } });
}
