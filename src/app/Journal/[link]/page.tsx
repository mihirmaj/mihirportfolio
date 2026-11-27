import { entries } from './entries';
import JournalEntry from './JournalEntry';

export function generateStaticParams() {
    return entries.map((e) => ({ link: e.link }));
}

// Any link not generated at build time returns a 404
export const dynamicParams = false;

type PageProps = {
    params: Promise<{ link: string }>;
};

export default async function Page({ params }: PageProps) {
    const { link } = await params;
    const entry = entries.find((e) => e.link === link);

    return <JournalEntry entry={entry} />;
}
