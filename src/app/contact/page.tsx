import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Fale conosco - Sujeito Dev - Loja",
  description: "Fale conosco com a nossa equipe de suporte",
  keywords: [
    "fale conosco",
    "suporte",
    "equipe de suporte",
    "atendimento ao cliente",
    "atendimento ao cliente online",
    "atendimento ao cliente por telefone",
    "atendimento ao cliente por email",
    "atendimento ao cliente por whatsapp",
  ],
  openGraph: {
    title: "Fale conosco - Sujeito Dev - Loja",
    description: "Fale conosco com a nossa equipe de suporte",
    type: "website",
    url: "https://sujeitodev.com/contact",
    images: [
      {
        url: "https://sujeitodev.com/logo.png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fale conosco - Sujeito Dev - Loja",
    description: "Fale conosco com a nossa equipe de suporte",
    images: ["https://sujeitodev.com/logo.png"],
  },
  alternates: {
    canonical: "https://sujeitodev.com/contact",
  },
  robots: {
    // Indexação para a pagina de contato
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

export default function ContactPage() {
  return (
    <>
      <header className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center">
            Fale Conosco
          </h1>
          <p className="text-xl text-center mt-4 opacity-90">
            Estamos prontos para ajudar você
          </p>
        </div>
      </header>

      <main className="py-8 bg-white min-h-screen w-full">
        <div className="container mx-auto px-4 py-12 w-full">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Início
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 font-medium">Contato</li>
            </ol>
          </nav>

          <article className="max-w-4xl mx-auto">
            <section className="mb-12">
              <p className="text-lg text-gray-700 mb-8">
                Precisa de ajuda para escolher o componente ideal? Tem dúvidas
                sobre algum produto? Nossa equipe de especialistas está pronta
                para atender você. Entre em contato através dos canais abaixo ou
                visite nossa loja física.
              </p>
            </section>

            <div className="grid gap-8 md:grid-cols-2 mb-12">
              <section className="bg-gray-50 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-gray-900">
                  Informações de Contato
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">📧</span>
                      Email
                    </h3>
                    <a
                      href="mailto:teste@teste.com"
                      className="text-blue-600 hover:text-blue-800 hover:underline"
                      itemProp="email"
                    >
                      teste@teste.com
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">📞</span>
                      Telefone
                    </h3>
                    <a
                      href="tel:+123123123"
                      className="text-blue-600 hover:text-blue-800 hover:underline"
                      itemProp="telephone"
                    >
                      (11) 3456-7890
                    </a>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">🕐</span>
                      Horário de Atendimento
                    </h3>
                    <p className="text-gray-700" itemProp="openingHours">
                      Segunda a Sexta: 9h às 18h
                      <br />
                      Sábado: 9h às 13h
                      <br />
                      Domingo: Fechado
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-gray-50 p-8 rounded-lg">
                <h2 className="text-2xl font-semibold mb-6 text-gray-900">
                  Endereço da Loja
                </h2>
                <div
                  itemProp="address"
                  itemScope
                  itemType="https://schema.org/PostalAddress"
                >
                  <p className="text-gray-700 mb-4">
                    <span itemProp="streetAddress">Av. Paulista, 1000</span>
                    <br />
                    <span itemProp="addressLocality">São Paulo</span>,{" "}
                    <span itemProp="addressRegion">SP</span>
                    <br />
                    CEP: <span itemProp="postalCode">01310-100</span>
                  </p>
                  <Link
                    href="https://maps.google.com/?q=Av.+Paulista,+1000,+São+Paulo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Ver no Mapa
                  </Link>
                </div>
              </section>
            </div>

            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                Formas de Contato
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">💬</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Chat Online
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Atendimento em tempo real através do nosso chat
                  </p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors">
                    Iniciar Chat
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">📧</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    Email
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Envie sua dúvida e retornaremos em até 24h
                  </p>
                  <a
                    href="mailto:contato@techstorepc.com"
                    className="inline-block bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    Enviar Email
                  </a>
                </div>
                <div className="border border-gray-200 rounded-lg p-6 text-center hover:shadow-md transition-shadow">
                  <div className="text-4xl mb-4">📱</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    WhatsApp
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Fale conosco diretamente pelo WhatsApp
                  </p>
                  <a
                    href="https://wa.me/551134567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors"
                  >
                    Abrir WhatsApp
                  </a>
                </div>
              </div>
            </section>

            <section className="bg-blue-50 p-8 rounded-lg mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-gray-900">
                Perguntas Frequentes
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Qual o prazo de entrega?
                  </h3>
                  <p className="text-gray-700">
                    O prazo de entrega varia conforme a região e o tipo de frete
                    escolhido. Geralmente entre 3 a 10 dias úteis para todo o
                    Brasil.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Aceitam trocas e devoluções?
                  </h3>
                  <p className="text-gray-700">
                    Sim! Você tem até 7 dias corridos após o recebimento para
                    solicitar troca ou devolução, desde que o produto esteja na
                    embalagem original e sem uso.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Como funciona a garantia?
                  </h3>
                  <p className="text-gray-700">
                    Todos os nossos produtos possuem garantia do fabricante.
                    Além disso, oferecemos suporte técnico gratuito para ajudar
                    você com qualquer dúvida sobre instalação ou configuração.
                  </p>
                </div>
              </div>
            </section>

            <section className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">
                Não Encontrou o Que Procura?
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Nossa equipe está sempre disponível para ajudar você a encontrar
                o componente ideal.
              </p>
              <div className="flex justify-center gap-4">
                <Link
                  href="/products"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Ver Produtos
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  Sobre Nós
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
    </>
  );
}
