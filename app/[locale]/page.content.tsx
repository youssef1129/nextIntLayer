import { t, type Dictionary } from "intlayer";

const pageContent = {
    key: "page",
    content: {
        title: t({
            en: "Stolos | Under Construction",
            fr: "Stolos | En Construction",
        }),
        description: t({
            en: "Stolos is coming soon. Our team is working hard to bring you something amazing.",
            fr: "Stolos arrive bientôt. Notre équipe travaille d'arrache-pied pour vous proposer quelque chose d'incroyable.",
        }),
    },
} satisfies Dictionary;

export default pageContent;