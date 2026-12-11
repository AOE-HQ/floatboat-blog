import { resolveBlogChrome } from "@/chrome/resolve-chrome";
import { BlogSubscribePopup } from "@/components/blog/subscribe-popup";

export const revalidate = 3600;

export default async function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { Header, Footer } = await resolveBlogChrome("en");

  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BlogSubscribePopup locale="en" />
    </div>
  );
}
