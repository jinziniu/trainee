import { VStack } from "@chakra-ui/react";
import { products } from "./data/Product";
import ProductListRowShell from "./ProductListRowShell";

export function ProductList() {
  return (
    <VStack gap="12px" w="full">
      {products.map((p) => (
        <ProductListRowShell key={p.id} product={p} />
      ))}
    </VStack>
  );
}
