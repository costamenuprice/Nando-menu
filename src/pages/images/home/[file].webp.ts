import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { variants } from '../../../data/home-images';

export function getStaticPaths() {
  return Array.from(variants, ([file, props]) => ({ params: { file }, props }));
}

export const GET: APIRoute = async ({ props }) => {
  const { src, width, square } = props;
  const bytes = await sharp('public' + src)
    .resize(width, square ? width : undefined)
    .webp({ quality: 82 })
    .toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
