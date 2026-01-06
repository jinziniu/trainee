import product1 from "../../../static/prouduct1.svg"; 

export type ProductStatus = "removed" | "reminder_sent" | "ok";

export type Product = {
  id: string;
  title: string;
  url: string;
  image: string;
  status: ProductStatus;
  selected?: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
    selected: true,
  },
  {
    id: "2",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
  },
  {
    id: "3",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "reminder_sent",
  },
  {
    id: "4",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
  },
  {
    id: "5",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
  },
  {
    id: "6",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
  },
  {
    id: "7",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
  },
  {
    id: "8",
    title: "Product title goes here",
    url: "https://yourproducturlgoeshere1122.com",
    image: product1,
    status: "removed",
  },
];
