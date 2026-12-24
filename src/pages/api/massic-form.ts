import type { APIRoute } from 'astro';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (import.meta.env.SANITY_DATASET !== 'test') {
    return new Response(null, { status: 404 });
  }

  const submission = await request.json().catch(() => null);
  if (
    typeof submission?.name !== 'string' ||
    !submission.name.trim() ||
    !submission.fields ||
    typeof submission.fields !== 'object' ||
    Array.isArray(submission.fields)
  ) {
    return new Response(null, { status: 400 });
  }

  // Acknowledge the test submission without writing or forwarding the answers.
  return new Response(null, { status: 204 });
};
