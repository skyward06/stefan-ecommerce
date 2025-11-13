interface Collection {
  id: string;
  slug: string;
  name: string;
  products: { id: string }[];
}

export default Collection;
