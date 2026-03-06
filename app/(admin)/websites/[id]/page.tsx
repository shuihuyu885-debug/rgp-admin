import { notFound } from 'next/navigation';
import { getWebsiteById } from '@/data/websites.data';
import { WebsiteDetail } from '@/components/websites/WebsiteDetail';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function WebsiteDetailPage({ params }: Props) {
  const { id } = await params;
  const website = getWebsiteById(id);
  if (!website) notFound();
  return <WebsiteDetail website={website} />;
}
