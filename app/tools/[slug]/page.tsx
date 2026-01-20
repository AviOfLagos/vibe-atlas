import { toolsData } from '@/lib/toolsData';
import ToolLandingPage from '@/components/Tools/ToolLandingPage';
import { notFound, redirect } from 'next/navigation';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  const { slug } = await params;
  const tool = toolsData.find((t) => t.slug === slug);
 
  if (!tool) {
    return {
      title: 'Tool Not Found',
    }
  }
 
  return {
    title: tool.seo.title,
    description: tool.seo.description,
    keywords: tool.seo.keywords,
    openGraph: {
      title: tool.seo.title,
      description: tool.seo.description,
      type: 'website',
    }
  }
}

export async function generateStaticParams() {
  return toolsData.map((tool) => ({
    slug: tool.slug,
  }));
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const tool = toolsData.find(t => t.slug === slug);

  if (!tool) {
    notFound();
  }

  // If the tool is active and has a hardcoded route (like token-calculator), 
  // ideally we should redirect. BUT, Next.js dynamic routes catch all.
  // We can either render the component here OR redirect to the specific folder.
  // For 'token-calculator', we have a specific folder at /tools/token-calculator.
  // This dynamic route /tools/[slug] usually conflicts if a folder exists.
  // However, Next.js gives precedence to specific files folders.
  // So /tools/token-calculator folder takes precedence over /tools/[slug].
  // This file effectively catches everything ELSE.
  
  if (tool.status === 'active') {
      // If we are here, it means we hit a slug that IS active but maybe 
      // meant to be redirected if we change architecture? 
      // For now, only 'token-calculator' is active and it has its own folder.
      // So this block might technically be unreachable for 'token-calculator'
      // unless we rename the folder.
      
      // Let's render the landing page anyway if we add new active tools 
      // that DON'T have custom complex logic yet? 
      // No, active tools should have their own UI.
      return <ToolLandingPage tool={tool} />;
  }

  return <ToolLandingPage tool={tool} />;
}
