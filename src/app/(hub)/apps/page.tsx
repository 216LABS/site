import { footerHtml, wrapHtml } from "./markup";

export default function AppsPage() {
  return (
    <>
      <div className="wrap" dangerouslySetInnerHTML={{ __html: wrapHtml }} />
      <footer dangerouslySetInnerHTML={{ __html: footerHtml }} />
    </>
  );
}
