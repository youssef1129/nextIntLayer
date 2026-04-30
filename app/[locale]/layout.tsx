import { type NextLayoutIntlayer, IntlayerClientProvider } from "next-intlayer";
import { Inter } from "next/font/google";
import { getHTMLTextDir } from "intlayer";

const inter = Inter({ subsets: ["latin"] });
export { generateStaticParams } from "next-intlayer";

const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
    const { locale } = await params;
    return (
        <html lang={locale} dir={getHTMLTextDir(locale)}>
            <body className={inter.className + " min-h-screen"}>
                <IntlayerClientProvider locale={locale}>
                    {children}
                </IntlayerClientProvider>
            </body>
        </html>
    );
};

export default LocaleLayout;