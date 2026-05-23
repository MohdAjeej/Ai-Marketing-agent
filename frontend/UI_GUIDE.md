# UI Guide - Visual Walkthrough

## 🎨 Application Screens

### 1. Authentication Screen

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  [🧠]  AI Marketing Agent                                       │
│                                                                 │
│  Find leads, shape markets, and prepare                        │
│  personalized campaigns.                                        │
│                                                                 │
│  [Lead discovery] [Target lists]                               │
│  [Proposal drafts] [Bulk email preparation]                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  [Sign in] [Sign up]                                           │
│                                                                 │
│  Welcome back                                                   │
│  Open your campaign cockpit                                     │
│                                                                 │
│  Email                                                          │
│  [you@company.com                                    ]          │
│                                                                 │
│  Password                                                       │
│  [At least 6 characters                              ]          │
│                                                                 │
│  [🔐 Sign in                                         ]          │
│                                                                 │
│  MongoDB stores user accounts and saved campaigns.              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### 2. Main Dashboard - Sidebar

```
┌─────────────────────────────────────┐
│ [🧠]  AI Marketing Agent            │
│                                     │
│ Lead-to-proposal command center     │
│ Signed in as John Doe               │
│                                     │
│ AI engine                           │
│ [ChatGPT Codex            ▼]        │
│                                     │
│ Target industry                     │
│ [Manufacturing            ▼]        │
│                                     │
│ Market region                       │
│ [India                    ▼]        │
│                                     │
│ Campaign objective                  │
│ ┌─────────────────────────────────┐ │
│ │ Book qualified discovery calls  │ │
│ │ with sales leaders who need     │ │
│ │ AI-assisted lead qualification  │ │
│ └─────────────────────────────────┘ │
│                                     │
│ Data source policy                  │
│ [Approved public business... ▼]     │
│                                     │
│ Target list size                    │
│ [━━━━━●━━━━━━━━━━━━━━━━━━━━━━━━]   │
│ 6 accounts                          │
│                                     │
│ ☑ Require human approval before     │
│   email send                        │
│                                     │
│ [▶ Run    ] [⬇ CSV    ]            │
│                                     │
└─────────────────────────────────────┘
```

---

### 3. Main Dashboard - Workspace Header

```
┌─────────────────────────────────────────────────────────────────┐
│ Pipeline cockpit                                                │
│ Find markets, rank accounts, write pitch angles, and prepare   │
│ custom outreach.                                                │
│                                                    [✨ Ready]    │
│                                                    [🚪 Sign out] │
└─────────────────────────────────────────────────────────────────┘
```

---

### 4. Metrics Section

```
┌─────────────────────────────────────────────────────────────────┐
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│ │ 🎯       │ │ 📊       │ │ ✉️       │ │ 🛡️       │           │
│ │ 6        │ │ 3        │ │ 6        │ │ 1        │           │
│ │ target   │ │ market   │ │ email    │ │ review   │           │
│ │ accounts │ │ openings │ │ drafts   │ │ flags    │           │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
└─────────────────────────────────────────────────────────────────┘
```

---

### 5. MongoDB Status Banner

```
┌─────────────────────────────────────────────────────────────────┐
│ 💾  MongoDB enabled                          [💾 Save campaign] │
│                                                                 │
│ Accounts and saved campaigns are handled by the Express         │
│ backend. Lead data should come from approved CRM, opt-in,       │
│ public business, or enrichment-provider sources.                │
└─────────────────────────────────────────────────────────────────┘
```

---

### 6. Step 1 - Potential Leads Table

```
┌─────────────────────────────────────────────────────────────────┐
│ Step 1                                          [🔍 Refresh]    │
│ Potential leads and customers                                   │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ Company    │ Contact  │ LinkedIn │ Phone  │ Source │ Fit │P││ │
│ ├─────────────────────────────────────────────────────────────┤ │
│ │ Apex Auto  │ Riya     │ linkedin │ +91-80 │ Enrich │ 86 │H││ │
│ │ Components │ Mehta    │ .com/in/ │ -5550- │ vendor │    │ ││ │
│ │ Manufact.. │ VP Sales │ riya-... │ 1132   │        │    │ ││ │
│ ├─────────────────────────────────────────────────────────────┤ │
│ │ MedNova    │ Arjun    │ linkedin │ +91-22 │ CRM    │ 82 │H││ │
│ │ Clinics    │ Rao      │ .com/in/ │ -5550- │ opt-in │    │ ││ │
│ │ Healthcare │ Growth   │ arjun... │ 8190   │        │    │ ││ │
│ ├─────────────────────────────────────────────────────────────┤ │
│ │ Harbor     │ Nisha    │ linkedin │ +971-4 │ Public │ 72 │M││ │
│ │ Realty     │ Kapoor   │ .com/in/ │ -555-  │ review │    │ ││ │
│ │ Real Est.. │ Managing │ nisha... │ 0188   │        │    │ ││ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘

Legend:
H = High Priority (Red badge)
M = Medium Priority (Gold badge)
L = Low Priority (Blue badge)
```

---

### 7. Step 2 - New Markets Panel

```
┌─────────────────────────────────────────────┐
│ Step 2                                      │
│ New markets to approach                     │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ Dealer and distributor networks         │ │
│ │ Automate partner lead routing,          │ │
│ │ follow-up, quote drafts, and account    │ │
│ │ scoring.                                │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ Export-led manufacturers                │ │
│ │ Use multilingual outreach and proposal  │ │
│ │ generation for new country expansion.   │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ Industrial equipment sellers            │ │
│ │ Prioritize accounts by installed base,  │ │
│ │ service renewals, and inquiry urgency.  │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

---

### 8. Step 3 - Target Customer List

```
┌─────────────────────────────────────────────┐
│ Step 3                                      │
│ Target customer list                        │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ Apex Auto Components                    │ │
│ │ Riya Mehta, VP Sales. Signals:          │ │
│ │ expanding dealer network, manual CRM    │ │
│ │ hygiene, recent hiring for sales ops.   │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ ┌─────────────────────────────────────────┐ │
│ │ MedNova Clinics                         │ │
│ │ Arjun Rao, Growth Head. Signals:        │ │
│ │ multi-city expansion, patient           │ │
│ │ acquisition push, call center overload. │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ ... (4 more targets)                        │
└─────────────────────────────────────────────┘
```

---

### 9. Step 4 - Customized Proposals

```
┌─────────────────────────────────────────────────────────────────┐
│ Step 4                                      [📋 Copy prompt]    │
│ Customized pitch and proposal                                   │
│                                                                 │
│ ┌─────────────────────┐ ┌─────────────────────┐ ┌────────────┐ │
│ │ Apex Auto Comp..    │ │ MedNova Clinics:    │ │ Harbor ... │ │
│ │ 30-day AI marketing │ │ 30-day AI marketing │ │ 30-day ... │ │
│ │ pilot               │ │ pilot               │ │ pilot      │ │
│ │                     │ │                     │ │            │ │
│ │ Focus: Book qual... │ │ Focus: Book qual... │ │ Focus: ... │ │
│ │                     │ │                     │ │            │ │
│ │ Lead angle: expand  │ │ Lead angle: multi-  │ │ Lead an... │ │
│ │ dealer network,     │ │ city expansion,     │ │ luxury ... │ │
│ │ manual CRM hygiene. │ │ patient acquisition │ │ inventory  │ │
│ │                     │ │ push.               │ │ launch.    │ │
│ │ Pilot: enrich ex... │ │ Pilot: enrich ex... │ │ Pilot: ... │ │
│ │                     │ │                     │ │            │ │
│ │ Success metric:     │ │ Success metric:     │ │ Success... │ │
│ │ approved target...  │ │ approved target...  │ │ approved.. │ │
│ └─────────────────────┘ └─────────────────────┘ └────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

---

### 10. Step 5 - Bulk Emails

```
┌─────────────────────────────────────────────────────────────────┐
│ Step 5                                  [📞 Review before send] │
│ Bulk email with customization                                   │
│                                                                 │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│ │ Apex Auto... │ │ MedNova Cl.. │ │ Harbor Rea.. │           │
│ │ AI-assisted  │ │ AI-assisted  │ │ AI-assisted  │           │
│ │ pipeline...  │ │ pipeline...  │ │ pipeline...  │           │
│ │              │ │              │ │              │           │
│ │ To: Riya ... │ │ To: Arjun... │ │ To: Nisha... │           │
│ │              │ │              │ │              │           │
│ │ Hi Riya, I   │ │ Hi Arjun, I  │ │ Hi Nisha, I  │           │
│ │ noticed Apex │ │ noticed Med  │ │ noticed Har  │           │
│ │ Auto Compo.. │ │ Nova Clinic  │ │ bor Realty   │           │
│ │ has signals  │ │ has signals  │ │ has signals  │           │
│ │ around exp.. │ │ around mul.. │ │ around lux.. │           │
│ │              │ │              │ │              │           │
│ │ We help man  │ │ We help hea  │ │ We help rea  │           │
│ │ ufacturing   │ │ lthcare tea  │ │ l estate te  │           │
│ │ teams qual.. │ │ ms qualify.. │ │ ams qualify  │           │
│ └──────────────┘ └──────────────┘ └──────────────┘           │
│                                                                 │
│ ... (3 more emails)                                             │
└─────────────────────────────────────────────────────────────────┘
```

---

### 11. Campaign History

```
┌─────────────────────────────────────────────────────────────────┐
│ Saved campaigns                                  [✓ 3 saved]   │
│ MongoDB campaign history                                        │
│                                                                 │
│ ┌─────────────────────────────────┐ ┌────────────────────────┐ │
│ │ Manufacturing India campaign    │ │ Healthcare India ca... │ │
│ │ 6 leads, 6 emails. Updated      │ │ 5 leads, 5 emails. ... │ │
│ │ 1/15/2024, 3:45 PM.             │ │ 1/14/2024, 2:30 PM.    │ │
│ └─────────────────────────────────┘ └────────────────────────┘ │
│                                                                 │
│ ┌─────────────────────────────────┐                            │
│ │ Real Estate GCC campaign        │                            │
│ │ 4 leads, 4 emails. Updated      │                            │
│ │ 1/13/2024, 11:20 AM.            │                            │
│ └─────────────────────────────────┘                            │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Scheme

### Primary Colors
- **Coral (#c7573d)**: Primary actions, accents, logo
- **Teal (#08756f)**: Secondary actions, scores, highlights
- **Gold (#c79327)**: Medium priority, warnings
- **Blue (#3267a8)**: Low priority, info

### Neutral Colors
- **Ink (#17211f)**: Main text
- **Muted (#63716d)**: Secondary text
- **Paper (#f7f8f5)**: Background
- **Panel (#ffffff)**: Card backgrounds
- **Line (#dfe5e1)**: Borders

### Semantic Colors
- **High Priority**: Coral (red)
- **Medium Priority**: Gold (yellow)
- **Low Priority**: Blue
- **Success**: Green (#436220)
- **Error**: Dark red (#a33a27)

---

## 📐 Layout Structure

### Desktop (> 1080px)
```
┌────────────────────────────────────────────────────┐
│ Sidebar (370px)  │  Workspace (remaining)          │
│                  │                                  │
│ - Logo           │  - Header                        │
│ - Config         │  - Metrics (4 cards)             │
│ - Controls       │  - MongoDB banner                │
│                  │  - Panels (2 columns)            │
│                  │    - Leads table (full width)    │
│                  │    - Markets | Target list       │
│                  │    - Proposals (full width)      │
│                  │    - Emails (full width)         │
│                  │    - History (full width)        │
└────────────────────────────────────────────────────┘
```

### Tablet (768px - 1080px)
```
┌────────────────────────────────────────────────────┐
│ Sidebar (full width, not sticky)                   │
└────────────────────────────────────────────────────┘
┌────────────────────────────────────────────────────┐
│ Workspace (full width)                              │
│ - All panels stack vertically (single column)       │
└────────────────────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌──────────────────────┐
│ Sidebar (full width) │
│ - Reduced padding    │
│ - Smaller text       │
└──────────────────────┘
┌──────────────────────┐
│ Workspace            │
│ - Single column      │
│ - Stacked panels     │
│ - Horizontal scroll  │
│   for tables         │
└──────────────────────┘
```

---

## 🎯 Interactive Elements

### Buttons
```
Primary:   [▶ Run Agent]        (Coral background, white text)
Secondary: [⬇ Export CSV]       (Gold background, dark text)
Ghost:     [🔍 Refresh]          (Light teal background, teal text)
```

### Form Controls
```
Select:    [Manufacturing     ▼]  (White background, border)
Textarea:  ┌──────────────────┐   (White background, border)
           │ Campaign objective│
           └──────────────────┘
Slider:    [━━━━━●━━━━━━━━━━━]   (Coral accent)
Checkbox:  ☑ Require review       (Coral accent)
```

### Status Indicators
```
Status:    [✨ Campaign ready]    (Green pill)
Priority:  [High]                 (Red badge)
           [Medium]               (Gold badge)
           [Low]                  (Blue badge)
Score:     [86]                   (Teal badge)
```

---

## 📱 Responsive Breakpoints

```css
/* Desktop */
@media (min-width: 1081px) {
  - Two-column layout
  - Sticky sidebar
  - Full table width
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1080px) {
  - Single column layout
  - Non-sticky sidebar
  - Stacked panels
}

/* Mobile */
@media (max-width: 767px) {
  - Single column
  - Reduced padding
  - Smaller fonts
  - Horizontal scroll for tables
}
```

---

## 🎨 Component Styles

### Cards
- White background
- 1px border (#dfe5e1)
- 8px border radius
- Box shadow (subtle)
- 18px padding

### Tables
- Full width
- Collapsed borders
- Alternating row colors (subtle)
- Horizontal scroll on mobile
- Sticky header (optional)

### Forms
- White inputs
- Light border
- 8px border radius
- Focus state (teal outline)
- Error state (red border)

### Badges
- Inline-flex display
- Rounded corners (999px)
- Bold text (850 weight)
- Color-coded by type
- Padding: 5px 8px

---

## ✨ Animations & Transitions

### Hover Effects
```css
button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}
```

### Loading States
```css
button:disabled {
  opacity: 0.72;
  cursor: not-allowed;
}
```

### Transitions
- Button hover: 200ms ease
- Input focus: 150ms ease
- Panel expand: 300ms ease

---

This UI guide provides a visual reference for the complete application interface. All components are fully styled and responsive!
