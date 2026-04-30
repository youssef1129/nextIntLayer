import { t, type Dictionary } from "intlayer";

const sidebarContent = {
  key: "sidebar",
  content: {
    beta: "Bêta",
    dashboard: t({ en: "Dashboard", fr: "Tableau de bord" }),
    list: t({ en: "List", fr: "Liste" }),
    edit: t({ en: "Edit", fr: "Édition" }),
    bookmark: t({ en: "Bookmark", fr: "Signet" }),
    library: t({ en: "Library", fr: "Bibliothèque" }),
    notifications: t({ en: "Notifications", fr: "Notifications" }),
    messages: t({ en: "Messages", fr: "Messages" }),
    support: t({ en: "Support", fr: "Support" }),
    profile: t({ en: "Profile", fr: "Profil" }),
    switchLocale: t({ en: "Switch Language", fr: "Changer de langue" }),
  },
} satisfies Dictionary;

export default sidebarContent;
