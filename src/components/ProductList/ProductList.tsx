import { type Product } from "../types/product";

type Props = {
  products: Product[]
}

export function ProductList({ products }: Props) {

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}

// import { useDeferredValue } from "react";
// import { type Product } from "./types";

// type Props = {
//   products: Product[]
// }

// export function ProductList({ products }: Props) {

//   const values = useDeferredValue(products)

//   return (
//     <ul>
//       {values.map((value) => (
//         <li key={value.id}>{value.name}</li>
//       ))}
//     </ul>
//   );
// }