import Link from "next/link";
import productsData from "@/data/products.json";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sujeito Dev - Loja",
  description: "Loja de produtos eletrônicos para PC",
  keywords: [
    "produtos PC",
    "componentes PC",
    "hardware",
    "placas de vídeo",
    "processadores",
    "memória RAM",
    "SSD",
    "gaming",
  ],
  openGraph: {
    title: "Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    type: "website",
    url: "https://sujeitodev.com",
    images: [
      {
        url: "https://sujeitodev.com/logo.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    images: ["https://sujeitodev.com/logo.png"],
  },
  alternates: {
    canonical: "https://sujeitodev.com",
  },
  robots: {
    // Indexação para a pagina inicial
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function Home() {
  const featuredProducts = productsData.products.slice(0, 6);

  return (
    <>
      <header className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center">
            Sujeito Dev - LOJA
          </h1>
          <p className="text-xl md:text-2xl text-center mb-8 opacity-90">
            Componentes Eletrônicos de Alta Performance para Seu PC
          </p>
          <p className="text-lg text-center max-w-3xl mx-auto opacity-80">
            Encontre os melhores produtos eletrônicos para montar ou atualizar
            seu computador. Placas de vídeo, processadores, memória RAM, SSDs e
            muito mais das melhores marcas do mercado.
          </p>
        </div>
      </header>

      <main className="py-8 bg-white min-h-screen w-full">
        <div className="container mx-auto px-4 py-12">
          <section className="mb-16">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-black">
                Produtos em Destaque
              </h2>
              <Link
                href="/products"
                className="text-blue-600 hover:text-blue-800 font-semibold hover:underline"
              >
                Ver Todos os Produtos →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="p-6">
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.shortDescription}
                    </p>

                    <div className="mb-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl font-bold text-green-600">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <div className="flex items-center">
                          <span className="text-yellow-500">★</span>
                          <span className="ml-1 font-semibold">
                            {product.rating}
                          </span>
                        </div>
                        <span className="text-gray-500">
                          ({product.reviews} avaliações)
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/products/${product.slug}`}
                        className="flex-1 bg-blue-600 text-white text-center px-4 py-2 rounded hover:bg-blue-700 transition-colors font-medium"
                      >
                        Ver Detalhes
                      </Link>
                      <Link
                        href="/products"
                        className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-gray-600"
                        aria-label="Ver todos os produtos"
                      >
                        Ver Catálogo
                      </Link>
                    </div>

                    <div className="mt-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          product.inStock
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {product.inStock ? "Em Estoque" : "Fora de Estoque"}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="bg-gray-50 rounded-lg p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold mb-6 text-center text-black">
              Por Que Escolher a TechStore PC?
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Produtos de Alta Performance
                </h3>
                <p className="text-gray-600">
                  Selecionamos apenas os melhores componentes do mercado para
                  garantir máxima performance no seu PC.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Melhores Preços
                </h3>
                <p className="text-gray-600">
                  Oferecemos os melhores preços do mercado com promoções e
                  descontos especiais regularmente.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Garantia e Suporte
                </h3>
                <p className="text-gray-600">
                  Todos os produtos vêm com garantia do fabricante e suporte
                  técnico especializado.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-center text-black">
              Categorias de Produtos
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {Array.from(
                new Set(productsData.products.map((p) => p.category))
              ).map((category) => (
                <Link
                  key={category}
                  href={`/products?category=${encodeURIComponent(category)}`}
                  className="bg-white border border-gray-200 rounded-lg p-6 text-center hover:border-blue-500 hover:shadow-md transition-all"
                >
                  <h3 className="font-semibold text-lg text-gray-600">
                    {category}
                  </h3>
                  <p className="text-sm text-gray-600 mt-2">
                    {
                      productsData.products.filter(
                        (p) => p.category === category
                      ).length
                    }{" "}
                    produtos
                  </p>
                </Link>
              ))}
            </div>
          </section>

          <section className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-black">
              Pronto para Montar seu PC dos Sonhos?
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Explore nosso catálogo completo e encontre todos os componentes
              que você precisa.
            </p>
            <Link
              href="/products"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Ver Todos os Produtos
            </Link>
          </section>
        </div>
      </main>
    </>
  );
}
