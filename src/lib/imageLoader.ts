export default function imageLoader({ src }: { src: string }): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  if (src.startsWith("/") && basePath && !src.startsWith(`${basePath}/`)) {
    return `${basePath}${src}`;
  }
  return src;
}
