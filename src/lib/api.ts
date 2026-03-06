export interface Product {
  name: string;
  price_mad: string;
  link: string;
  rating: string;
  image_url?: string;
}

export interface SearchResponse {
  status: "fresh" | "cached";
  data: {
    products: Product[];
  };
}

export async function smartSearch(query: string): Promise<SearchResponse> {
  const url = '/api/smart-search';

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // 'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    let errMsg = `API error: ${response.status}`;
    try {
      const errorData = await response.json();
      if (errorData.detail) errMsg = errorData.detail;
    } catch (e) {
      // Ignored
    }
    throw new Error(errMsg);
  }

  return response.json();
}
