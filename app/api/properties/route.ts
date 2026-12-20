import { NextResponse, type NextRequest } from 'next/server';
import { properties } from '@/data/properties';

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const keyword = search.get('q')?.trim().toLowerCase() ?? '';
  const type = search.get('type');
  const minPrice = Number(search.get('minPrice') ?? 0);
  const maxPrice = Number(search.get('maxPrice') ?? 0);
  const minArea = Number(search.get('minArea') ?? 0);
  const maxArea = Number(search.get('maxArea') ?? 0);
  const rooms = Number(search.get('rooms') ?? 0);
  const featured = search.get('featured') === 'true';
  const sort = search.get('sort') ?? 'newest';
  const limit = Number(search.get('limit') ?? 0);

  await pause(240 + Math.random() * 220);

  let items = properties.filter((property) => {
    if (type && type !== 'all' && property.type !== type) return false;
    if (minPrice && property.price < minPrice) return false;
    if (maxPrice && property.price > maxPrice) return false;
    if (minArea && property.area < minArea) return false;
    if (maxArea && property.area > maxArea) return false;
    if (rooms && property.rooms < rooms) return false;
    if (featured && !property.featured) return false;

    if (keyword) {
      const haystack = [
        property.title.en,
        property.title.ar,
        property.location.en,
        property.location.ar,
        property.neighborhood.en,
        property.neighborhood.ar,
        property.description.en,
        property.description.ar,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(keyword)) return false;
    }

    return true;
  });

  items = [...items].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'area-desc':
        return b.area - a.area;
      default:
        return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    }
  });

  if (limit > 0) items = items.slice(0, limit);

  return NextResponse.json({ items, total: items.length });
}
