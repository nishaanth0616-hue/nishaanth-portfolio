const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const shapes = {
  python: (
    <>
      <path d="M18 8.5c3.6 0 5.5 1.8 5.5 4.4S21.4 17 18 17h-2.2c-3.2 0-5.3 1.8-5.3 4.4S13.2 26 17.2 26" {...stroke} />
      <circle cx="15.2" cy="12.2" r="1" fill="currentColor" />
      <circle cx="20.2" cy="22.6" r="1" fill="currentColor" />
    </>
  ),
  c: <path d="M23.5 13.2a7.2 7.2 0 1 0 0 9.6" {...stroke} />,
  cpp: (
    <>
      <path d="M20 13.2a6.4 6.4 0 1 0 0 9.6" {...stroke} />
      <path d="M26 15.2v4.2M24 17.3h4.2M31 20.4v3.2M29.4 22h3.2" {...stroke} />
    </>
  ),
  html: <path d="M13 12.5 8.5 18 13 23.5M23 12.5 27.5 18 23 23.5M20 11l-3.2 14" {...stroke} />,
  css: <path d="M12 13h8l-1 4h6l-4.2 8L14 21.2" {...stroke} />,
  js: (
    <>
      <rect x="8" y="8" width="20" height="20" rx="4" {...stroke} />
      <path d="M15 22v-6l4 6v-6M23 16.5c1.2-1 3.2-1 3.2 1.2 0 3-3.2 2.2-3.2 4.6" {...stroke} />
    </>
  ),
  sql: (
    <>
      <rect x="8" y="10" width="20" height="16" rx="2" {...stroke} />
      <path d="M8 15.5h20M14 15.5V26M8 20.5h20" {...stroke} />
    </>
  ),
  firebase: <path d="M18 7.5 11 26h14L18 7.5zM15.2 18.5 18 12l2.6 6.5" {...stroke} />,
  pandas: (
    <>
      <rect x="8" y="9" width="8.5" height="8" rx="1.4" {...stroke} />
      <rect x="19.5" y="9" width="8.5" height="8" rx="1.4" {...stroke} />
      <rect x="8" y="19.5" width="8.5" height="7.5" rx="1.4" {...stroke} />
      <rect x="19.5" y="19.5" width="8.5" height="7.5" rx="1.4" {...stroke} />
    </>
  ),
  git: (
    <>
      <circle cx="12" cy="11" r="2.2" {...stroke} />
      <circle cx="12" cy="25" r="2.2" {...stroke} />
      <circle cx="24" cy="16" r="2.2" {...stroke} />
      <path d="M12 13.2v9.6M13.8 12.2c4.2 1 7.6 2.2 8.4 3.2" {...stroke} />
    </>
  ),
  github: (
    <>
      <circle cx="18" cy="18" r="9" {...stroke} />
      <path d="M14 18.5c0 3 1.4 5 4 5s4-2 4-5M14.5 16.5h7" {...stroke} />
    </>
  ),
  vscode: (
    <>
      <path d="M8 12.5 14 18 8 23.5M14 18h14" {...stroke} />
      <path d="M20 11.5 27 8v20l-7-3.5" {...stroke} />
    </>
  ),
  jupyter: (
    <>
      <rect x="9" y="7.5" width="18" height="21" rx="2" {...stroke} />
      <circle cx="18" cy="17" r="3.2" {...stroke} />
      <path d="M13 11h6" {...stroke} />
    </>
  ),
  ai: (
    <>
      <circle cx="18" cy="18" r="2" {...stroke} />
      <circle cx="10" cy="13" r="1.6" {...stroke} />
      <circle cx="26.5" cy="12.5" r="1.6" {...stroke} />
      <circle cx="25" cy="25" r="1.6" {...stroke} />
      <circle cx="11" cy="24.5" r="1.6" {...stroke} />
      <path d="M11.4 14.2 16.4 17M24.8 13.6 19.6 16.8M23.6 23.8 19.4 19.2M12.4 23.4 16.4 19.2" {...stroke} />
    </>
  ),
  analytics: (
    <>
      <path d="M8 26.5h20" {...stroke} />
      <path d="M11 22v-5M17 22V12M23 22v-8" {...stroke} />
    </>
  ),
  backend: (
    <>
      <path d="M10 13h16M10 18h16M10 23h16" {...stroke} />
      <path d="M13 10.5v15.5" {...stroke} />
    </>
  ),
  software: (
    <>
      <rect x="7.5" y="9" width="21" height="16" rx="2" {...stroke} />
      <path d="M7.5 13.5h21M12 22.5l2.2-3-2.2-2M17 22.5h4" {...stroke} />
    </>
  ),
  react: (
    <>
      <circle cx="18" cy="18" r="2" fill="currentColor" />
      <ellipse cx="18" cy="18" rx="10" ry="4" {...stroke} />
      <ellipse cx="18" cy="18" rx="10" ry="4" transform="rotate(60 18 18)" {...stroke} />
      <ellipse cx="18" cy="18" rx="10" ry="4" transform="rotate(120 18 18)" {...stroke} />
    </>
  ),
  flutter: (
    <>
      <path d="M20 8 10 18l3.2 3.2L26.4 8H20z" {...stroke} />
      <path d="M20 18.2 14.8 23.4 20 28.5h6.4l-5.2-5.1 5.2-5.2H20z" {...stroke} />
    </>
  ),
  aws: (
    <>
      <path d="M10.5 20.5a4.5 4.5 0 0 1 1.1-8.8 5.8 5.8 0 0 1 11.2-1 4.2 4.2 0 0 1 1.7 8.1" {...stroke} />
      <path d="M10 24.5c4.5 2.4 11.5 2.4 16 0" {...stroke} />
      <path d="m24.5 22.8 2 1.7-1.6 2.1" {...stroke} />
    </>
  ),
};

export function Mark({ id }) {
  return (
    <svg className="mark" viewBox="0 0 36 36" aria-hidden="true">
      {shapes[id]}
    </svg>
  );
}
