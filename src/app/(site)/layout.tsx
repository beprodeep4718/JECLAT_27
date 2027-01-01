import "lenis/dist/lenis.css";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

/** Styles and providers for the public pages. They live here, not in the root layout, to stay out of /studio. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Providers>{children}</Providers>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
