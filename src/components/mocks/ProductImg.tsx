import type { Product } from "@/lib/products";

/** A sample product photo. Decorative unless given alt text. */
export function ProductImg({ product, alt = "" }: { product: Pick<Product, "img">; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/img/${product.img}`} alt={alt} loading="lazy" decoding="async" />;
}
