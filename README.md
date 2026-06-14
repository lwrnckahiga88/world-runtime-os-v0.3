# World Runtime OS v0.3

A plugin-based national infrastructure runtime system.

## Core Idea
Everything is a plugin:
- SHA
- Insurance
- Payments
- Identity
- Healthcare systems

## Run

```bash
npm install
npm run dev
```

## Execute plugin

```bash
POST /execute
{
  "pluginId": "sha-plugin",
  "method": "read",
  "payload": "P001"
}
```

## Vision
A national-scale interoperability layer for Kenya and beyond.
