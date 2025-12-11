import Link from "next/link";
import productsData from "@/data/products.json";
import { Metadata } from "next";

// JSON-LD Schema para o produto metodo para codificar dados estruturados utilizando o formato json
/* 
• Ajudar Motores de Busca: Ajuda os mecanismos de busca a entenderem o conteúdo e o contexto das suas páginas.
• Melhorar Resultados (Rich Results): Contribui para que o site tenha melhores resultados de pesquisa, melhores classificações (ratings) e maior compatibilidade com assistentes de IA e pesquisa por voz
*/

export const metadata: Metadata = {
  title: "Produtos - Sujeito Dev - Loja",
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
    title: "Produtos - Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    type: "website",
    url: "https://sujeitodev.com/products",
    images: [
      {
        url: "https://sujeitodev.com/logo.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Produtos - Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    images: ["https://sujeitodev.com/logo.png"],
  },
  alternates: {
    canonical: "https://sujeitodev.com/products",
  },
  robots: {
    // Indexação para a pagina de produtos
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

export default function ProductsPage() {
  const products = productsData.products;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Produtos - Sujeito Dev - Loja",
    description: "Loja de produtos eletrônicos para PC",
    numerOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem", // Cada item da lista
      position: index + 1, // Posição na lista (importante para ordenação)
      item: {
        "@type": "Product", // Tipo: produto individual
        name: product.name, // Nome do produto (usado em rich snippets)
        description: product.description, // Descrição do produto
        brand: product.brand, // Marca (importante para e-commerce)
        category: product.category, // Categoria (ajuda na organização)
        offers: {
          "@type": "Offer", // Informações de oferta/preço
          price: product.price, // Preço numérico (necessário para rich snippets de preço)
          priceCurrency: "USD", // Moeda (padrão ISO 4217)
          availability: product.inStock
            ? "https://schema.org/InStock" // URL Schema.org para disponibilidade
            : "https://schema.org/OutOfStock", // Importante para Google Shopping
        },
        aggregateRating: {
          "@type": "AggregateRating", // Avaliações agregadas
          ratingValue: product.rating, // Nota média (1-5)
          reviewCount: product.reviews, // Quantidade de avaliações (aumenta credibilidade)
        },
        url: `https://meusite.com/products/${product.slug}`, // URL do produto (importante para indexação)
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Catálogo de Produtos
          </h1>
          <p className="text-xl opacity-90">
            {products.length} produtos disponíveis
          </p>
        </div>
      </header>

      <main className="py-8 bg-white min-h-screen w-full">
        <div className="container mx-auto px-4 py-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Início
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">Produtos</li>
            </ol>
          </nav>

          <section>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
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

                    <h2 className="text-xl font-semibold mb-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-gray-900 hover:text-blue-600 transition-colors"
                      >
                        {product.name}
                      </Link>
                    </h2>

                    <p className="text-gray-600 mb-4 line-clamp-2">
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

                    <div className="text-sm text-gray-600 mb-4">
                      <div className="flex items-center mb-1">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1 font-semibold">
                          {product.rating}
                        </span>
                        <span className="ml-2">
                          ({product.reviews} avaliações)
                        </span>
                      </div>
                      <p className="text-gray-500">
                        {product.brand} • {product.category}
                      </p>
                    </div>

                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors font-medium"
                    >
                      Ver Detalhes
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
