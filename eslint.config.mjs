import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  {
    // public/admin/decap-cms.js là bản Decap đóng gói sẵn (5MB), không lint.
    ignores: [".next/**", "node_modules/**", "next-env.d.ts", "public/admin/**"],
  },
];

export default eslintConfig;
