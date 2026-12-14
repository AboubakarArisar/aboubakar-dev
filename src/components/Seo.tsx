import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Abou Bakar Arisar | Full-Stack Software Engineer",
    description: "Abou Bakar Arisar is a full-stack software engineer from Pakistan building web apps, browser games and community products, including CastleHub, Last Light and Typeverse.",
  },
  "/projects": {
    title: "Projects | Abou Bakar Arisar",
    description: "Explore Abou Bakar Arisar's web apps, browser games and developer tools, including CastleHub, Last Light, Typeverse and Pindari Coders. Live demos and source code.",
  },
  "/after-hours": { title: "After Hours | Abou Bakar Arisar", description: "A collection of interactive experiments by Abou Bakar Arisar." },
  "/about": {
    title: "About | Abou Bakar Arisar",
    description: "Meet Abou Bakar Arisar, a full-stack software engineer and Sukkur IBA Computer Science graduate based in Pakistan, building web products from interface to deployment.",
  },
  "/experience": {
    title: "Experience | Abou Bakar Arisar",
    description: "Explore Abou Bakar Arisar's software engineering experience across web development, backend APIs and freelance projects, plus education and technical skills.",
  },
  "/contact": {
    title: "Contact | Abou Bakar Arisar",
    description: "Contact Abou Bakar Arisar for full-stack web development, browser games and software engineering opportunities. Share your project or schedule a conversation.",
  },
};

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = pages[path];
    const title = page?.title ?? "Page not found | Abou Bakar Arisar";
    const description = page?.description ?? "This page could not be found. Explore Abou Bakar Arisar's portfolio, projects and contact information.";
    document.title = title;
    const values = {
      'meta[name="description"]': description,
      'meta[property="og:title"]': title,
      'meta[property="og:description"]': description,
      'meta[property="og:url"]': `https://www.aboubakarisar.tech${path}`,
      'meta[name="twitter:title"]': title,
      'meta[name="twitter:description"]': description,
      'meta[name="robots"]': page ? "index, follow, max-image-preview:large" : "noindex, follow",
    };
    for (const [selector, content] of Object.entries(values)) {
      document.querySelector(selector)?.setAttribute("content", content);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (page) canonical?.setAttribute("href", `https://www.aboubakarisar.tech${path}`);
    else canonical?.removeAttribute("href");
  }, [pathname]);
  return null;
}
