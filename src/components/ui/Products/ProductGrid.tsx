// src/components/products/ProductGrid.tsx
import { SimpleGrid } from "@chakra-ui/react";
import ProductCardShell from "./ProductCardShell";
import { products } from "./data/Product"; // ← 改成你的实际相对路径

export function ProductGrid() {
  return (
    <SimpleGrid
      columns={{ base: 1, md: 2, lg: 3, xl: 4 }}
      gap="24px"
      w="full"
    >
      {products.map((p) => (
        <ProductCardShell key={p.id} product={p} />
      ))}
    </SimpleGrid>
  );
}
