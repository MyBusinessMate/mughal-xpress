# Database Engineer Handoff — Mughal Xpress & Storehouse

## 1. Current Architecture
- **Framework**: Next.js 16.5.2 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4.
- **State & Prototype Persistence**: `StorehouseProvider` (`src/context/StorehouseContext.tsx`) manages in-memory prototype state seeded from static TypeScript datasets (`src/data/menu.ts`, `src/data/site-config.ts`, `src/data/assets.ts`).
- **Browser-Only Preferences**:
  - `mughal-xpress-temporary-theme` (`localStorage` for `/color` preview).
  - `mughal-xpress-blog-posts` (`localStorage` for `/storehouse/blogs` & `/blog` prototype).
  - `mx_welcome_dismissed`, `mx_featured_dish_dismissed`, `mx_arrange_grid_dismissed` (`sessionStorage` for popup frequency).

## 2. Domain Models
- **Dishes (`StorehouseDish`)**: `src/lib/storehouse/types.ts` (`id`, `name`, `slug`, `shortDescription`, `description`, `categoryId`, `originalPrice`, `sellingPrice`, `spiceLevel`, `ingredients`, `preparationDetails`, `flavourProfile`, `dietaryInformation`, `deliveryPartners`, `media` (max 5), `ratingDistribution` (`1..5`), `showRatings`, `isPublished`, `isFeatured`, `showInMenuBook`, `menuBookOrder`, `availabilityStatus`, `createdAt`, `updatedAt`). Derived metrics (`discountAmount`, `discountPercentage`, `totalRatings`, `averageRating`) are computed via `getDiscountMetrics()` and `getRatingMetrics()`.
- **Assets (`AssetRecord`)**: `src/data/assets.ts` (`id`, `name`, `src`, `type`, `mimeType`, `category`, `alt`, `tags`, `folder`).
- **Business Info (`BusinessInformation`)**, **Delivery Partners (`DeliveryPartnerConfig`)**, **Deal of the Day (`DealOfDayBanner`)**, **Media (`MediaLibraryItem`)**, **Activity (`ActivityEntry`)**: `src/lib/storehouse/types.ts`.
- **Blog Posts (`BlogPostRecord`)**: `src/lib/blog/posts.ts`.

## 3. Repository Contracts (`src/lib/repositories/interfaces.ts`)
- `AssetRepository` (`getAll`, `getById`, `getByCategory`, `search`)
- `MenuRepository` (`getAll`, `getVisible`, `getBySlug`, `getByCategory`)
- `CategoryRepository` (`getAll`, `getBySlug`)
- `StorehouseDishRepository` (`getAll`, `save`, `remove`)
- `BusinessRepository` (`get`, `update`)
- `DeliveryRepository` (`getAll`, `update`)
- `PromotionRepository` (`getAll`, `save`, `remove`)
- `BlogRepository` (`getAll`, `getPublished`, `getBySlug`, `save`, `remove`)

Current static/mock adapters live in `src/lib/repositories/static/index.ts`.

## 4. Media Storage Handoff
- `DishEditorForm.tsx` currently uses `URL.createObjectURL(file)` for local browser previews only.
- When connecting Firebase Storage / S3 / R2, upload the file to object storage, store the returned `storageKey` + `publicUrl` + `mimeType` + `fileSize` in the `MediaLibraryItem` / `DishMediaItem` record, and revoke temporary object URLs.

## 5. Authentication & Authorization (Required Before Production)
- `/storehouse` currently has `robots: { index: false, follow: false }` metadata **only** — there is **no** server-side authentication or authorization guard.
- Before public deployment, add server-side session verification (e.g., Next.js Middleware + Firebase Auth / NextAuth) protecting `/storehouse/**` and all future write APIs.

## 6. Integration Checklist
1. Implement database-backed adapters for each interface in `src/lib/repositories/interfaces.ts`.
2. Swap `StorehouseProvider` (`src/context/StorehouseContext.tsx`) to call the async repository adapters instead of in-memory state.
3. Connect media upload in `DishEditorForm.tsx` to your storage provider.
4. Add server-side auth middleware for `/storehouse/**`.
