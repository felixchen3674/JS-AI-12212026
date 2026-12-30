import React from "react";
import DayNav from "../../../components/DayNav";
import ProductCard from "./ProductCard";

export default function Lecture() {
  const products = [
    { id: 1, title: "Notebook", price: 5, stock: 12 },
    { id: 2, title: "Pen", price: 2, stock: 0 },
    { id: 3, title: "Backpack", price: 35, stock: 4 },
  ];

  return (
    <div className="page lecture-page">
      <title>Day 6 — Lecture Canvas</title>
      <DayNav day="day6-components-basics" current="lecture" />
      <h1>Day 6 — Lecture Canvas</h1>

      <Foo
        title="Keyboard"
        price={100}
        stock={7}
        metaData={{ a: "1", b: 2, c: "3" }}
        arr={[1, 2, 3, 4, 5]}
        // react={React}
        isOnSale={false}
        handleClick={() => {
          console.log("click");
        }}
      />
      {/* <ProductCard title="Mouse" price={20} stock={0} /> */}
      {/* <ProductCard price={100} stock={10} title="mouse" />
      <ProductCard price={100} stock={0} title="Keyboard" /> */}

      {products.map((product) => {
        const { id, price, stock, title } = product;
        return (
          <ProductCard
            key={id}
            id={id}
            price={price}
            stock={stock}
            title={title}
          />
        );
      })}

      {/* {products.map((product) => (
        console.log(product)
        <ProductCard key={product.id} {...product} />
      ))} */}

      <Numbers />
    </div>
  );
}

// mac: option + esc
// window: ctrl + space

function Button() {
  return (
    <div>
      <button>Click</button>
      <div>this is a button</div>
    </div>
  );
}

function Foo(props: any) {
  return <div>something</div>;
}

function Numbers() {
  const nums = [1, 2, 3, 4, 4, 5, 5, 6];

  return (
    <div>
      {nums.map((num, index) => {
        return <button key={index}>{num}</button>;
      })}
    </div>
  );
}
