const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const hasSanityEnv = Boolean(projectId && dataset);

function getSanityApiUrl(query: string, params?: Record<string, string>) {
  if (!projectId || !dataset) {
    throw new Error("Sanity environment variables are not configured.");
  }

  const searchParams = new URLSearchParams({
    query,
  });

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      searchParams.set(`$${key}`, JSON.stringify(value));
    }
  }

  return `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}?${searchParams.toString()}`;
}

type SanityQueryResponse<T> = {
  result: T;
};

export async function fetchSanityQuery<T>(query: string, params?: Record<string, string>) {
  const response = await fetch(getSanityApiUrl(query, params), {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error(`Sanity request failed with status ${response.status}.`);
  }

  const payload = (await response.json()) as SanityQueryResponse<T>;
  return payload.result;
}
