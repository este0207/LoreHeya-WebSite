import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const match = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}\.(jpg|png|webp|avif)$/.exec(filename);
  if (!match) return new Response(null, { status: 404 });

  try {
    const bytes = await readFile(path.join(process.cwd(), 'public/uploads', filename));
    return new Response(new Uint8Array(bytes), {
      headers: {
        'Content-Type': match[1] === 'jpg' ? 'image/jpeg' : `image/${match[1]}`,
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return new Response(null, { status: 404 });
    throw error;
  }
}
