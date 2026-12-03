/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      comment: "Circular dependencies merusak arsitektur dan coupling.",
      from: {},
      to: {
        circular: true,
      },
    },
    {
      name: "no-ui-importing-higher-layers",
      severity: "error",
      comment: "Komponen UI murni (components/ui) tidak boleh bergantung pada features, pages, app, store, three, atau data.",
      from: { path: "^src/components/ui" },
      to: {
        path: "^src/(features|pages|app|store|three|data)",
      },
    },
    {
      name: "no-three-importing-app-layers",
      severity: "error",
      comment: "Layer 3D (src/three) harus decoupled dari pages, app, dan features.",
      from: { path: "^src/three" },
      to: {
        path: "^src/(pages|app|features)",
      },
    },
    {
      name: "no-lib-importing-app-layers",
      severity: "error",
      comment: "Layer utilitas (src/lib) harus menjadi layer bawah tanpa dependensi ke UI/features.",
      from: { path: "^src/lib" },
      to: {
        path: "^src/(components|features|pages|app|three|store)",
      },
    },
    {
      name: "no-cross-feature-deep-import",
      severity: "error",
      comment: "Impor antar fitur harus melalui public entry (index.ts), bukan file internal.",
      from: { path: "^src/features/([^/]+)/" },
      to: {
        path: "^src/features/(?!$1/)[^/]+/(?!index\\.(ts|tsx)$).+",
      },
    },
  ],
  options: {
    doNotFollow: {
      path: "node_modules",
    },
    tsPreCompilationDeps: true,
    tsConfig: {
      fileName: "tsconfig.app.json",
    },
  },
};
