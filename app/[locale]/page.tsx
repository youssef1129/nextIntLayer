import type { FC } from "react";
import { IntlayerClientProvider, type NextPageIntlayer } from "next-intlayer";
import { IntlayerServerProvider, useIntlayer } from "next-intlayer/server";

const PageContent: FC = () => {
    const content = useIntlayer("page");

    return (
        <>
            <p>{content.getStarted.main}</p>
            <code>{content.getStarted.pageLink}</code>
        </>
    );
};

const Page: NextPageIntlayer = async ({ params }) => {
    const { locale } = await params;

    return (
        <IntlayerServerProvider locale={locale}>
            <IntlayerClientProvider locale={locale}>{locale}</IntlayerClientProvider>
            <PageContent />
        </IntlayerServerProvider>
    );
};

export default Page;