import { SiteChrome } from "@/components/SiteChrome";
import { Container, TextLink } from "@/components/ui";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteChrome>
      <Container className="py-28 sm:py-36">
        <p className="num text-[15px] text-faint">404</p>
        <h1 className="mt-4 text-[2.5rem] leading-[1.06] tracking-[-0.03em] text-fg sm:text-[3.5rem]">
          This page is not here
        </h1>
        <div className="mt-8">
          <TextLink href="/">Back to the homepage</TextLink>
        </div>
      </Container>
    </SiteChrome>
  );
}
