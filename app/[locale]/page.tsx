import {
    getIntlayer,
} from "intlayer";
import type { Metadata } from "next";
import {
    NextPageIntlayer,
    type LocalPromiseParams,
} from "next-intlayer";
import { IntlayerServerProvider, useIntlayer } from "next-intlayer/server";
import Link from "next/link";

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

const LinkComponent = () => {
    const content = useIntlayer("page");
    return (
        <div className="flex justify-center items-center h-screen w-screen">
            <Link href="/coming-soon">{content.title}</Link>
        </div>
    );
}
const Page: NextPageIntlayer = async ({ params }) => {
    const { locale } = await params;

    return (
        <IntlayerServerProvider locale={locale}>
            <LinkComponent />
        </IntlayerServerProvider>
    );
};

export default Page;