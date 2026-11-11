import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import Logo from "@/components/logo";

function NavTitle() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Logo width={28} height={28} />
      <span className="text-sm font-semibold tracking-[-0.01em]">Pilipinas Interface</span>
    </span>
  );
}

const links: NonNullable<BaseLayoutProps["links"]> = [
  { text: "Docs", url: "/docs" },
  { text: "Themes", url: "/docs/themes" },
  { text: "Project", url: "/docs/project" },
];

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <NavTitle />,
    },
    githubUrl: "https://github.com/haroldjeshua/pilipinas-interface",
    links,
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
