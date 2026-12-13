import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import { site } from "@/data/site";

const NotFound = () => (
  <main className="flex min-h-screen items-center bg-background">
    <Seo title={`Page not found · ${site.name}`} description="This page does not exist." path="/404" noindex />
    <div className="shell">
      <p className="label mb-4">404</p>
      <h1 className="text-heading-1 font-semibold">This page doesn't exist.</h1>
      <p className="mt-4 text-muted-foreground">
        <Link to="/" className="text-link">
          Return to the home page
        </Link>
      </p>
    </div>
  </main>
);

export default NotFound;
