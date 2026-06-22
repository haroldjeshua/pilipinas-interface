import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Logo from "@/components/logo";

function NavTitle() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Logo width={28} height={28} />
      <span className="font-semibold text-base">Pilipinas Interface</span>
    </span>
  );
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <NavTitle />,
    },
    githubUrl: "https://github.com/haroldjeshua/pilipinas-interface",
    links: [
      {
        text: "Docs",
        url: "/docs",
      },
      {
        text: "Research",
        url: "/research",
      },
      {
        text: "Experiments",
        url: "/experiments",
      },
      {
        text: "Contributing",
        url: "/contributing",
      },
    ],
  };
}

export function docsOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <NavTitle />,
    },
    githubUrl: "https://github.com/haroldjeshua/pilipinas-interface",
  };
}
