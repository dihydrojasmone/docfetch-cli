export async function fetchPage(url) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'docfetch/1.0',
      'Accept': 'text/html',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url} (${response.status})`);
  }

  return response.text();
}
