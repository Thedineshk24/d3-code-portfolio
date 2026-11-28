# 04: Filterable Featured Projects & Interactive Architecture Drawer

**What to build:** Build the Featured Projects showcase with category filters (`All`, `Design Systems`, `AI & R&D`, `Founder Products`), instant keyword/tech search, Project Access Classification badges (`Public Live`, `Architecture Case Study`, `Proprietary Internal`), and an accessible Base UI detail drawer showing interactive architecture schematics, verified outcomes, tech stack, and verified external links.

**Blocked by:** 02

**Status:** done

- [x] All 5 Featured Projects render with accurate Project Access Classification badges and verified links (`validateitnow.xyz` for Validateitnow; Architecture Case Study for Getkavoo; Proprietary Internal for Docthub projects)
- [x] Category pills and search input filter Featured Projects deterministically via the tested domain logic
- [x] Clicking or pressing Enter on a project card opens a Base UI slide-over detail drawer with interactive Architecture Schematic and verified outcomes
- [x] Escape closes the drawer cleanly and restores focus; Playwright E2E verifies filter, search, drawer, and keyboard navigation
