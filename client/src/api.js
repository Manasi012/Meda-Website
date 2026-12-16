// Site content comes straight from shared/content.js; the API is only used for enquiries.

export async function sendEnquiry(payload) {
  const res = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      res.status === 422 ? 'Please check the highlighted fields.' : 'Could not send your enquiry. Please try again.';
    const err = new Error(message);
    err.fields = body.fields || {};
    throw err;
  }
  return body;
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
