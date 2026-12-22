---
name: fromsight-flow
description: Prepare local batches of still JPEG, PNG or WebP copies for review or cross-device transfer via FromSight MCP. Use for SKU numbering, resizing, conversion and exact deduplication.
---

Use the FromSight Flow stdio server with a dedicated folder chosen by the user. Pass only the explicitly selected leaf filenames in their requested order. Never broaden the folder or read unrelated files.

Use find_duplicates to preview exact matches. Pairs use one-based positions [duplicate, first]. Set deduplicate only when requested. Use prepare_files or prepare_transfer once per batch with all settings, including prefix for SKU numbering. For compression choose compress_images or specify a target format. Original without resize preserves bytes including metadata. Re-encoding may remove metadata. Never delete originals.

Example for two numbered product photos:

    {"files":["front.jpg","back.png"],"prefix":"BAG-047","format":"webp","maxEdge":1600,"quality":82}

Check counts, duplicates and output folder. On error report any partial folder and stop. For transfer, ask the user to review the output and drag it onto the intended device at https://fromsight.com/drop, verify the pairing code and approve the offer. Never claim delivery from a staging result. No account or cloud token is needed.
