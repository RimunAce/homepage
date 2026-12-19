# Contributing

Feel free to submit issues or pull requests.
But why would you want to contribute to this project?

## Development

Copy `.env.example` to `.env.local` for the public Appwrite settings. Keep `.env.local` out of Git.

```bash
bun install
bun run dev
```

Open http://localhost:3000. See [DESIGN.md](DESIGN.md) for the layout and [PRODUCT.md](PRODUCT.md) for the data sources and interactions.

Run `bun run lint` and `bun run build` before submitting a change. Appwrite Sites deploys `main` to [respire.my](https://respire.my/).

Simple. Now go wild.
