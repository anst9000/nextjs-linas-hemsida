import { createClient } from "next-sanity"

export const client = createClient({
  projectId: "zc7og9l7",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
})
