#!/usr/bin/env bun

const args = Bun.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log(`eshop-deals — Nintendo eShop promotions CLI

Usage:
  bun run src/index.ts
  bun start
  eshop-deals

This CLI has no affiliation with Nintendo. All rights belong to Nintendo.
`);
  process.exit(0);
}

console.log("eshop-deals is ready.");
