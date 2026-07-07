# Glossary

Precise definitions for the domain. Agents must use these terms consistently; ambiguity here causes bugs in data models and UI.

## Package
A sellable unit. Combines:
- one room (or room category),
- one or more experiences,
- one or more services,
- a price,
- availability (units per date, or capacity per date range).

Packages are the primary thing the visitor browses and books. Examples: VIP, Standard, Romántico, Familiar.

## Room
A physical private room (or room category) at the lodge. Not sold standalone on the public site; offered only as a component of a package. In the admin it may be edited independently for photos, description, base attributes.

## Experience (activity)
A curated activity offered at or from the lodge. Examples: guided trek in the Sacred Valley, Andean ceremony, cooking class, horseback ride, stargazing. Composable into packages; can also appear standalone on the site for storytelling, but booking always routes through a package.

## Service
A non-activity amenity included in a package. Examples: breakfast, airport transfer, Wi-Fi, daily cleaning, welcome offering. Composable into packages; not bookable standalone.

## Reservation (booking request)
A visitor's request to book a package for a date range and number of guests. The system records a request and (today) does not take payment; availability is decremented atomically via RPC. Status: `created | unavailable | duplicate | conflict`.

## Inventory
Date-indexed availability for a package. Source of truth for "can this be booked?". Decided only by Postgres, never by app reads. See `.decisions/0002-availability-concurrency.md`.

## Content
Owner-editable text/media: package descriptions, room copy, experience blurbs, blog posts, homepage sections, contact info, social links, SEO metadata.

## Structural entity
A non-editable-by-owner schema-row: a new package template, a new experience template, a new service template. Owners **instantiate** pre-modeled templates and then edit content; they do not author new schemas at runtime. See `.decisions/0006-admin-content-vs-structural-split.md`.

## Placeholder asset
A temporary media slot used until real media is delivered. Must follow the manifest spec (dimensions, aspect ratio, weight, format) and visually respect the brand palette. See `.decisions/0005-media-placeholder-manifest.md`.

## Idempotency key
A client-provided unique identifier for a write operation, reused across retries. The server treats the same key as the same logical operation; see `.decisions/0003-idempotency-patterns.md`.