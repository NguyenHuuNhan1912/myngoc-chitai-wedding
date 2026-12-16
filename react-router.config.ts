import type { Config } from "@react-router/dev/config"

export default {
  // SPA: build ra file tĩnh trong build/client, không cần server
  ssr: false,
} satisfies Config
