import Link from "next/link";
import productsData from "@/data/products.json";
import { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productsData.products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Produto Não Encontrado - Sujeito Dev",
      description: "O produto solicitado não foi encontrado.",
      alternates: {
        canonical: `https://meusite.com/products/${slug}`,
      },
    };
  }

  return {
    title: `${product.name} - ${product.brand} | Sujeito Dev`,
    description: `${product.description} Preço: $${product.price}. ${
      product.inStock ? "Em Estoque" : "Fora de Estoque"
    }. Avaliação: ${product.rating}/5 estrelas com ${
      product.reviews
    } avaliações.`,
    keywords: [
      product.category,
      product.brand,
      product.name.toLowerCase(),
      "produtos PC",
      "hardware",
      "componentes",
    ],
    openGraph: {
      title: `${product.name} - ${product.brand}`,
      description: product.description,
      type: "website",
      images: product.image ? [product.image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.shortDescription,
    },
    alternates: {
      canonical: `https://meusite.com/products/${product.slug}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = productsData.products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <main className="container mx-auto px-4 py-8 bg-white">
        <article>
          <h1 className="text-4xl font-bold mb-6 text-black">
            Produto Não Encontrado
          </h1>
          <p className="text-lg mb-6">
            O produto que você está procurando não existe.
          </p>
          <Link
            href="/products"
            className="text-blue-600 hover:text-blue-800 hover:underline"
          >
            ← Voltar para Produtos
          </Link>
        </article>
      </main>
    );
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "BRL",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Metadata Course Store",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviews,
      bestRating: 5,
      worstRating: 1,
    },
    additionalProperty: product.features.map((feature) => ({
      "@type": "PropertyValue",
      name: "Feature",
      value: feature,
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
      <nav aria-label="Breadcrumb" className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600">
                Início
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/products" className="hover:text-blue-600">
                Produtos
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{product.name}</li>
          </ol>
        </div>
      </nav>

      <main className="py-8 bg-white min-h-screen w-full">
        <div className="container w-full mx-auto px-4 py-8">
          <article itemScope>
            <div className="grid gap-8 lg:grid-cols-2">
              <section>
                <h1
                  className="text-4xl font-bold mb-4 text-black"
                  itemProp="name"
                >
                  {product.name}
                </h1>

                <div className="mb-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      itemProp="offers"
                      itemScope
                      itemType="https://schema.org/Offer"
                    >
                      <span
                        className="text-3xl font-bold text-green-600"
                        itemProp="price"
                        content={product.price.toString()}
                      >
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="ml-4 text-lg text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        product.inStock
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                      itemProp="availability"
                      content={
                        product.inStock
                          ? "https://schema.org/InStock"
                          : "https://schema.org/OutOfStock"
                      }
                    >
                      {product.inStock ? "Em Estoque" : "Fora de Estoque"}
                    </span>
                  </div>
                </div>

                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center mb-3">
                    <span className="text-yellow-500 text-2xl">★</span>
                    <span className="ml-2 text-xl font-semibold">
                      {product.rating}
                    </span>
                    <span className="ml-2 text-gray-600">
                      ({product.reviews} avaliações)
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>
                      <strong>Marca:</strong>{" "}
                      <span itemProp="brand">{product.brand}</span>
                    </p>
                    <p>
                      <strong>Categoria:</strong> {product.category}
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-lg text-gray-700" itemProp="description">
                    {product.description}
                  </p>
                </div>

                <button
                  className={`w-full px-6 py-4 rounded-lg font-semibold text-lg transition-colors ${
                    product.inStock
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  disabled={!product.inStock}
                  aria-label={
                    product.inStock
                      ? `Adicionar ${product.name} ao carrinho`
                      : "Produto fora de estoque"
                  }
                >
                  {product.inStock
                    ? "Adicionar ao Carrinho"
                    : "Fora de Estoque"}
                </button>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                  Características Principais
                </h2>
                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                {product.specifications && (
                  <div className="mt-8">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                      Especificações Técnicas
                    </h2>
                    <dl className="grid gap-3">
                      {Object.entries(product.specifications).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between py-2 border-b border-gray-200"
                          >
                            <dt className="font-semibold text-gray-700 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}:
                            </dt>
                            <dd className="text-gray-600">
                              {Array.isArray(value) ? value.join(", ") : value}
                            </dd>
                          </div>
                        )
                      )}
                    </dl>
                  </div>
                )}
              </section>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
