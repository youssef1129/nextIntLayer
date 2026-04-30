import { t, type Dictionary } from "intlayer";

const constructionContent = {
  key: "construction",
  content: {
    title: t({
      en: "Page Under Construction",
      fr: "Page en construction",
    }),
    description: t({
      en: "This page is coming soon",
      fr: "Cette page arrive bientôt",
    }),
    description2: {
      before: t({
        en: "We are still in beta version, ",
        fr: "Nous sommes encore en version beta, ",
      }),
      brand: "Stolos",
      after: t({
        en: " is not yet complete, our team is working hard to bring you this page as soon as possible!",
        fr: " n'est pas encore complet, notre équipe travaille d'arrache pied pour vous apporter cette page au plus vite !",
      }),
    },
    news: t({
      en: "Our news here",
      fr: "Nos nouveautés ici",
    }),
    mascot: t({
      en: "/assets/MascotteEN.png",
      fr: "/assets/MascotteFR.png",
    }),
  },
} satisfies Dictionary;

export default constructionContent;
