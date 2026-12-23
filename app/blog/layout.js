import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";

export default function BlogLayout({ children }) {
  return (
    <>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}
