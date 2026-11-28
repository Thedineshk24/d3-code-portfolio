# 02: Verified Profile Data & Pure Domain / Math Core (TDD + Property Tests)

**What to build:** Populate strongly typed modules for the Portfolio Owner's verified LinkedIn PDF data and confirmed URLs, and build pure domain + physics math utilities (`toSlug`, `filterProjects`, `formatDateRange`, `getExperienceByTrack`, `validateInquiry`, `stepSpring`, `clampPointToBounds`) using red-green-refactor TDD and `vitest` + `fast-check` property-based tests.

**Blocked by:** 01

**Status:** done

- [x] Verified LinkedIn profile, Docthub Role Progression, Founder & Independent entries, Featured Projects, Education, Certifications, Languages, and Workflow Stages captured without fabricated fields
- [x] Pure slug, filter/search, timeline formatting, Inquiry validation, and spring/canvas clamping functions implemented test-first
- [x] `fast-check` property tests verify invariants across random inputs and boundary conditions
- [x] `pnpm test` and `pnpm typecheck` pass
