"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Nossa Visão",
          id: "about",
        },
        {
          name: "Produtos",
          id: "product",
        },
        {
          name: "Contato",
          id: "contact",
        },
      ]}
      brandName="WP OUTLET"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="WP Outlet RJ: Inovação Espacial no Estilo"
      description="Redefinindo o guarda-roupa masculino com tecnologia, design minimalista e uma visão de futuro audaciosa."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/closeup-confident-asian-man-with-arms-crossed_1262-884.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-confident-manager-cafeteria_1098-20954.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-wearing-blank-shirt_23-2149347544.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/two-identical-wedding-rings-lie-bottom-glass_8353-10239.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-realistic-globe-with-musical-elements_23-2151500717.jpg",
          alt: "User 5",
        },
      ]}
      buttons={[
        {
          text: "Explorar Coleção",
          href: "#product",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Design Futurista",
        },
        {
          type: "text",
          text: "Alta Performance",
        },
        {
          type: "text",
          text: "Conforto Espacial",
        },
        {
          type: "text",
          text: "Tecnologia Têxtil",
        },
        {
          type: "text",
          text: "Exclusividade",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Nossa Visão: Glassmorphism e Performance"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Sem desperdício de matéria-prima",
          "Sem designs obsoletos",
          "Sem comprometimento de qualidade",
          "Sem custos ocultos",
          "Sem desconforto",
        ],
      }}
      positiveCard={{
        items: [
          "Materiais de alta durabilidade",
          "Corte ergonômico tecnológico",
          "Design minimalista espacial",
          "Tecidos tecnológicos",
          "Conforto térmico",
        ],
      }}
      title="Por que a WP Outlet?"
      description="Tecnologia têxtil de ponta com um visual moderno."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardThree
      textboxLayout="split"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Jaqueta Orbital",
          price: "R$ 399",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-posing-studio_23-2148532568.jpg",
        },
        {
          id: "p2",
          name: "Camiseta Galaxy",
          price: "R$ 159",
          imageSrc: "http://img.b2bpic.net/free-photo/outfit-with-travelling-accessories-wooden-table_23-2147842494.jpg",
        },
        {
          id: "p3",
          name: "Calça Gravitacional",
          price: "R$ 289",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-accessoires-travel-with-man-clothing-concept-shirt-jean-mobile-phone-wooden-background-watch-sunglasses-shoes-wood-table_1921-80.jpg",
        },
        {
          id: "p4",
          name: "Moletom Neutron",
          price: "R$ 349",
          imageSrc: "http://img.b2bpic.net/free-photo/white-t-shirt-kids-hangers-clothing-store_7502-4283.jpg",
        },
        {
          id: "p5",
          name: "Camisa Quasar",
          price: "R$ 219",
          imageSrc: "http://img.b2bpic.net/free-photo/blond-man-with-shopping-bags-coffee_23-2148316521.jpg",
        },
        {
          id: "p6",
          name: "Shorts Lunar",
          price: "R$ 129",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-with-hat-head-shopping-nets_23-2148316508.jpg",
        },
      ]}
      title="Catálogo Espacial"
      description="Seleção exclusiva de moda masculina."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Impacto em Números"
      tag="Performance"
      metrics={[
        {
          id: "m1",
          value: "10k+",
          description: "Clientes Satisfeitos",
        },
        {
          id: "m2",
          value: "50+",
          description: "Produtos Exclusivos",
        },
        {
          id: "m3",
          value: "99%",
          description: "Taxa de Aprovação",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Estilo impecável",
          quote: "A melhor qualidade de tecido que já encontrei.",
          name: "João S.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg",
        },
        {
          id: "t2",
          title: "Futurista",
          quote: "O design da WP Outlet RJ é único.",
          name: "Marcos P.",
          role: "Engenheiro",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-competitive-employee_1098-2870.jpg",
        },
        {
          id: "t3",
          title: "Conforto total",
          quote: "Uso diariamente para trabalhar e sair.",
          name: "Lucas R.",
          role: "Arquiteto",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-young-man-against-blur-backdrop_23-2148130407.jpg",
        },
        {
          id: "t4",
          title: "Inovador",
          quote: "A proposta espacial realmente entrega conforto.",
          name: "Pedro M.",
          role: "Dev",
          imageSrc: "http://img.b2bpic.net/free-photo/alone-specialist-handsome-daydreaming-collar_1262-870.jpg",
        },
        {
          id: "t5",
          title: "Excelente atendimento",
          quote: "Entrega rápida e produto muito bem acabado.",
          name: "Felipe A.",
          role: "Gerente",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-with-tattooed-arm-wearing-white-shirt_613910-1888.jpg",
        },
      ]}
      title="O que dizem os navegantes"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="inline-image"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Como é a entrega?",
          content: "Entregamos via transportadora expressa em todo o Brasil.",
        },
        {
          id: "q2",
          title: "Como trocar?",
          content: "Trocas podem ser feitas em até 30 dias após a compra.",
        },
        {
          id: "q3",
          title: "Tem loja física?",
          content: "Sim, confira nossa seção de localização no rodapé.",
        },
      ]}
      title="Dúvidas Frequentes"
      faqsAnimation="slide-up"
      description="Tire suas dúvidas sobre nossa marca e processos."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Contato"
      title="Junte-se à Nossa Missão"
      description="Receba atualizações exclusivas e descontos de lançamento."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Empresa",
          items: [
            {
              label: "Sobre",
              href: "#",
            },
            {
              label: "Contato",
              href: "#",
            },
          ],
        },
        {
          title: "Suporte",
          items: [
            {
              label: "FAQ",
              href: "#",
            },
            {
              label: "Políticas",
              href: "#",
            },
          ],
        },
      ]}
      logoText="WP OUTLET"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
