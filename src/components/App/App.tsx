import { useState, type ChangeEvent, memo, useMemo, useTransition } from 'react';
import { generateProducts, filterProducts } from '../../ulits/productUtils.ts';
import { ProductList } from '../ProductList/ProductList.tsx';
import './App.css';

export const App = memo(() => {
  const [filterTerm, setFilterTerm] = useState('');

  const [isPending, startTransition] = useTransition();

 
  const dummyProducts = useMemo(() => generateProducts(), []);
  const filteredProducts = filterProducts(filterTerm, dummyProducts);

  const updateFilterHandler = (event: ChangeEvent<HTMLInputElement>) => {
    startTransition(() => {
      setFilterTerm(event.target.value);
    });
  };

  return (
    <>
      <input className="input" type="text" onChange={updateFilterHandler} />
      {isPending ? <h1>Загрузка...</h1> : <ProductList products={filteredProducts} />}
    </>
  );
});
