import Construction from "@/components/Construction";
import {
  getIntlayer,
} from "intlayer";
import type { Metadata } from "next";
import {
    IntlayerClientProvider,
  NextPageIntlayer,
  type LocalPromiseParams,
} from "next-intlayer";
import { IntlayerServerProvider } from "next-intlayer/server";

export const generateMetadata = async ({
    params,
}: LocalPromiseParams): Promise<Metadata> => {
    const { locale } = await params;
    const pageContent = getIntlayer("page", locale);

    return {
        title: pageContent.title,
        description: pageContent.description,
    };
};
const Page: NextPageIntlayer = async ({ params }) => {
    const { locale } = await params;

    return (
        <IntlayerServerProvider locale={locale}>
            <IntlayerClientProvider locale={locale}></IntlayerClientProvider>
            <Construction />
        </IntlayerServerProvider>
    );
};

export default Page;