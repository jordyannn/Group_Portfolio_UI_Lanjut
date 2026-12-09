src/
├── components/
│   ├── base/                  # Komponen UI universal (Slot & Variant)
│   │   ├── BaseButton.vue     # Tombol universal (primary, secondary, outline)
│   │   └── BaseCard.vue       # Wadah fleksibel dengan named slots (header, default, footer)
│   ├── features/              # Komponen fitur reusable lintas halaman
│   │   ├── CategoryFilter.vue # Filter kategori (Props -> Emit select)
│   │   ├── ProjectGrid.vue    # Grid proyek + penanganan Loading/Error/Empty State
│   │   ├── SearchBar.vue      # Input pencarian dengan Two-Way Binding (v-model)
│   │   └── StateSimBar.vue    # Kontrol simulasi state API
│   ├── MeetTeamScrollSection.vue
│   ├── Navbar.vue
│   ├── ProjectCard.vue        # Menggunakan BaseCard & BaseButton
│   ├── SkillBadge.vue
│   ├── StateFeedback.vue      # Empty, Error, dan Loading Skeleton
│   ├── TeamMemberCard.vue
│   └── TowerStackView.vue
├── services/
│   └── api.js
├── stores/
│   └── usePortfolio.js        # State terpusat (termasuk searchQuery & filter)
├── router/
│   └── index.js
└── views/
    ├── HomeView.vue           # Parent view mengorkestrasi fitur tanpa duplikasi UI
    ├── ProjectsView.vue
    ├── ProjectDetailView.vue
    ├── MemberDetailView.vue
    └── ContactView.vue