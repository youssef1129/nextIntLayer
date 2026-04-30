import { type NextLayoutIntlayer, IntlayerClientProvider } from "next-intlayer";
import { Inter } from "next/font/google";
import { getHTMLTextDir } from "intlayer";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });
export { generateStaticParams } from "next-intlayer";

const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
    const { locale } = await params;
    return (
        <html lang={locale} dir={getHTMLTextDir(locale)}>
            <body className={inter.className + " min-h-screen flex overflow-x-hidden"}>
                <IntlayerClientProvider locale={locale}>
                    <Sidebar />
                    <main className="flex-1 lg:ml-[90px] max-xl:p-6">
                        {children}
                    </main>
                </IntlayerClientProvider>
            </body>
        </html>
    );
};

export default LocaleLayout;