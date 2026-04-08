# CraftRoles — Niche Senior & Staff Engineering Job Board

A human-crafted, information-dense job board built explicitly for Senior, Staff, Principal, and Infrastructure Engineering roles.

## Core Philosophy & Curation Standards

Unlike high-volume, AI-generated job aggregators that scrape outdated roles with hidden compensation and recruiter spam, **CraftRoles** enforces strict listing standards:

1. **100% Mandatory Compensation Transparency**: Every role displays explicit base salary bands, equity percentages, and bonus structures upfront.
2. **Direct Engineering Contacts**: Each listing includes verified hiring manager details or engineering lead contacts.
3. **Information-Dense Scanning Layout**: Tabular, fast-to-scan grid with multi-facet filters for tech stack (`Rust`, `Go`, `Kubernetes`, `eBPF`), location/remote constraints, department specialization, and experience tier.
4. **1-Click Direct Application Flow**: Streamlined application modal with custom technical screening questions and instant confirmation.

## Tech Stack & Architecture

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS v4 + Plus Jakarta Sans & JetBrains Mono typography
- **Icons**: Lucide React
- **Animation**: Motion (selective, micro-interaction focused)
- **Palette**: Cool Gray (`#f8fafc` background) & Cobalt Blue (`#2563eb` primary accent) with high-contrast Slate UI elements

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type check
npm run lint

# Production build
npm run build
```

## Structure

- `/src/types.ts`: Comprehensive TypeScript interfaces for jobs, companies, applications, and filters.
- `/src/data/mockJobs.ts`: Hand-curated, authentic engineering role listings.
- `/src/components/`: Modular, accessible UI components (FilterBar, JobTable, JobDetailModal, ApplyModal, PostJobModal, SavedJobsDrawer, BrandStorySection).
