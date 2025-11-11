import ProductForm from "./ProductForm";

function ProductInfo() {
  return (
    <div className="mt-10 text-left">
      <div className="flex items-start gap-8 justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">
            Guia de despliegue de Juan
          </h1>
          <p className="text-xl font-bold mb-4 line-through">$100USD</p>
          <p className="mb-2 text-gray-300">
            Guia en PDF que recibes en tu correo electronico para aprender
            despliegue de aplicaciones moderno
          </p>
        </div>
        <div>
          <ProductForm />
        </div>
      </div>
    </div>
  );
}

export default ProductInfo;
