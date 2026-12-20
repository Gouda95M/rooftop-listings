import { NextResponse } from 'next/server';
import { agents, properties } from '@/data/properties';

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  await pause(180 + Math.random() * 160);
  const { id } = await params;

  const property = properties.find((item) => item.id === id);

  if (!property) {
    return NextResponse.json({ message: 'Listing not found' }, { status: 404 });
  }

  const agent = agents.find((item) => item.id === property.agentId) ?? agents[0];
  const related = properties.filter(
    (item) =>
      item.id !== property.id &&
      (item.type === property.type || item.neighborhood.en === property.neighborhood.en),
  );

  const closest = properties
    .filter((item) => item.id !== property.id && !related.includes(item))
    .sort((a, b) => Math.abs(a.price - property.price) - Math.abs(b.price - property.price));

  const similar = [...related, ...closest].slice(0, 3);

  return NextResponse.json({ property, agent, similar });
}
