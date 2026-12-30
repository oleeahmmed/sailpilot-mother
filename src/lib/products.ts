export type Product = { id: string; name: string; price: number; img: string; cat?: string };

/** Sample catalogue used by every storefront and counter graphic. */
export const PRODUCTS: Product[] = [
  { id: "dates", name: "Ajwa dates 500 g", price: 750, img: "ajwa-dates.jpg", cat: "Dry food" },
  { id: "almonds", name: "Almonds 250 g", price: 420, img: "almonds.jpg", cat: "Dry food" },
  { id: "turmeric", name: "Turmeric powder 200 g", price: 140, img: "turmeric-powder.jpg", cat: "Spices" },
  { id: "lentils", name: "Red lentils 1 kg", price: 165, img: "red-lentils.jpg", cat: "Staples" },
  { id: "cumin", name: "Whole cumin 100 g", price: 120, img: "cumin.jpg", cat: "Spices" },
  { id: "mix", name: "Mixed nuts 400 g", price: 690, img: "mix-dry-fruits.jpg", cat: "Dry food" },
  { id: "masala", name: "Garam masala 100 g", price: 180, img: "masala.jpg", cat: "Spices" },
];
