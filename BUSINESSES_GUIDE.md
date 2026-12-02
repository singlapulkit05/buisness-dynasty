# Business Dynasty — Complete Business Reference Guide

Complete technical & gameplay reference for all **17 businesses** (`14` purchasable + `3` merger-exclusive mega-corporations), derived directly from `shared/catalog.js`, `shared/business-models.js`, `shared/business-sim.js`, `shared/business-hq.js`, `shared/supply-chain.js`, `shared/engagement.js`, `shared/economy-events.js`, and `shared/engine.js`.

## 1. Quick Comparison Table (All 17 Businesses)

| # | ID | Name | Category | Acquisition | Purchase / Base Price | Catalog Base Income/hr | Neutral Lv 1 Net/hr* | Max Levels (`Lv` / `Infra` / `Eff`) | Workforce / Assets (`buyExtra`) |
|---|---|---|---:|---|---:|---:|---:|---:|---|
| 1 | `shop` | **Small retail shop** | `retail` | Direct Buy | $15,000 | $500 | $388 | 50 / 25 / 20 | Cashiers & Clerks ($2,250) |
| 2 | `taxi` | **Taxi company** | `fleet` | Direct Buy | $30,000 | $1,100 | $1,378 | 50 / 25 / 20 | Taxi Vehicles ($4,500) + Licensed Drivers ($2,400) |
| 3 | `transport` | **Transportation company** | `fleet` | Direct Buy | $75,000 | $2,500 | $3,348 | 50 / 25 / 20 | Cargo Trucks ($11,250) + Haulage Drivers ($6,000) |
| 4 | `construction` | **Construction company** | `project` | Direct Buy | $90,000 | $1,800 | $3,157 | 50 / 25 / 20 | Workers & Engineers ($13,500) |
| 5 | `it` | **IT company** | `project` | Direct Buy | $120,000 | $3,000 | $4,533 | 50 / 25 / 20 | Developers & Designers ($18,000) |
| 6 | `bank` | **Bank** | `bank` | Direct Buy | $500,000 | $12,000 | $848 | 50 / 25 / 20 | Vault Expansion ($75,000) |
| 7 | `clothing` | **Clothing brand** | `retail` | Direct Buy | $250,000 | $8,000 | $6,235 | 50 / 25 / 20 | Designers & Retail Staff ($37,500) |
| 8 | `factory` | **Factory** | `retail` | Direct Buy | $400,000 | $10,000 | $1,837 | 50 / 25 / 20 | Plant Operators ($60,000) |
| 9 | `dealer` | **Car dealership** | `retail` | Direct Buy | $300,000 | $9,000 | $4,600 | 50 / 25 / 20 | Sales Specialists ($45,000) |
| 10 | `shipping` | **Shipping company** | `fleet` | Direct Buy | $1,000,000 | $30,000 | $40,173 | 50 / 25 / 20 | Cargo Vessels ($150,000) + Maritime Crew ($80,000) |
| 11 | `oil` | **Oil and gas company** | `retail` | Direct Buy | $5,000,000 | $140,000 | -$2,450 | 50 / 25 / 20 | Oil Wells & Rigs ($750,000) + Petroleum Engineers ($400,000) |
| 12 | `sports` | **Sports club** | `sports` | Direct Buy | $750,000 | $15,000 | $12,084 | 50 / 25 / 20 | Star Players ($112,500) + Coaching Staff ($60,000) |
| 13 | `holding` | **Holding company** | `retail` | Buy or Merger | $10,000,000 | $400,000 | $68,000 | 50 / 25 / 20 | Managing Directors ($1,500,000) |
| 14 | `space` | **Space agency** | `project` | Direct Buy | $20,000,000 | $600,000 | $777,854 | 50 / 25 / 20 | Aerospace Engineers ($3,000,000) |
| 15 | `logistics_empire` | **Global Logistics Corp** | `fleet` | Merger Only | $2,500,000 | $85,000 | $113,823 | 50 / 25 / 20 | Cargo Vessels ($375,000) + Maritime Crew ($200,000) |
| 16 | `tech_conglomerate` | **Apex Tech Conglomerate** | `project` | Merger Only | $4,000,000 | $140,000 | $211,537 | 50 / 25 / 20 | Developers & Designers ($600,000) |
| 17 | `aerospace_titan` | **Orbital Aerospace Group** | `project` | Merger Only | $50,000,000 | $1,800,000 | $2,333,561 | 50 / 25 / 20 | Aerospace Engineers ($7,500,000) |

> \* **Neutral Lv 1 Net/hr:** Simulated Lv 1 revenue minus expenses using default management settings, 0 extra hires/fleet, balanced market (`steady`), and neutral AI rival wave (`demandMult = 1.0`).

## 2. Global Mechanics, Caps & Formulas

### Business Slots & Managers
- **Starting Business Slots:** `3` (`catalog.startingSlots`).
- **Expanding Slots (`expand`):** Costs `$10,000 × currentSlots` and takes `120s` (`2m`). There is no fixed maximum slot count.
- **Auto-Manager (`hireManager`):** Costs `1.5 × Purchase Price` (`150%`) per business. Modes:
  - `upgrade` (default): Automatically queues `level` upgrades up to `Lv 50` whenever cash is available.
  - `project`: Available only for `project` (`construction`, `it`, `space`, `tech_conglomerate`, `aerospace_titan`) and `sports` businesses. Auto-launches a `5m` (`300s`) project/match costing `20%` of business price and rewarding `30%` of business price (`1.5×` cost = `+10%` of business price net profit).
  - `paused`: Halts automation.
- **Selling a Business (`sellBusiness`):** Refunds **`70%` of current `businessValuation`** (blocked if an upgrade/project job is active or the business is locked in an ongoing merger).

### Upgrades (`level`, `infra`, `efficiency`)
- **Max Levels (All 17 Businesses):**
  - **Primary Level (`level`):** Max **50** (`dur`: `60s` base, `baseCost = 0.40`, `mult = 1.20`)
  - **Infrastructure (`infra`):** Max **25** (`dur`: `45s–60s` base, `baseCost = 0.25–0.35`, `mult = 1.22`)
  - **Efficiency (`efficiency`):** Max **20** (`dur`: `50s–55s` base, `baseCost = 0.35`, `mult = 1.25`)
- **Upgrade Cost Formula (`upgradeSpec`):** `price × baseCost × (mult ^ (currentLevel - 1))`
- **Upgrade Duration Formula:** `Math.round(baseDurationMs × (1 + (currentLevel - 1) × 0.35))`
  - For a `60s` base (`level`): Lv 1→2 takes `60s`, Lv 49→50 takes `1,068s` (`17m 48s`).
  - For a `45s` / `50s` / `55s` / `60s` base (`infra` max 25): Lv 24→25 takes `407.25s` / `452.5s` / `497.75s` / `543s`.
  - For a `50s` / `55s` base (`efficiency` max 20): Lv 19→20 takes `365s` / `401.5s`.
- **Scaling Effects:**
  - **`level`:** Multiplies base revenue and expenses by `1.16 ^ (level - 1)` (at Lv 50: `1.16^49 ≈ 1,437.38×`). Also raises fleet bay cap / project seat cap / stadium seats / bank vault capacity.
  - **`efficiency`:** Each level adds `+6%` revenue multiplier (`1 + (effLv - 1) × 0.06`, max `2.14×` at Lv 20) and cuts operating expenses by `-2.5%` per level (floored at `0.55×`, reached at Lv 19–20; for `bank`, cuts default risk & ops by `-3%`/lv floored at `0.45×`).

### Employees, Fleet, Star Players & Bank Vaults (`buyExtra`)
- **Hard Cap:** **None** — `buyExtra` in `shared/engine.js` does not impose a hard upper count limit on `staff`, `fleet`, `players`, or `vault`.
- **Operational Soft Caps & Diminishing Returns by Category:**
  - **`fleet` (`taxi`, `transport`, `shipping`, `logistics_empire`):** Starts with `1` vehicle + `1` driver (`1 + fleet`, `1 + staff`). Fleet Bay Cap = `6 + (infraLv - 1) × 3 + (level - 1) × 2` (ranges from `6` at Lv 1/Infra 1 up to **`176`** at Lv 50/Infra 25). Active units = `min(1 + fleet, 1 + staff, maxFleet)`. Hiring drivers or buying vehicles beyond the cap adds operating costs (`+0.07` per vehicle, `+0.06` per driver) without increasing active units.
  - **`project` (`construction`, `it`, `space`, `tech_conglomerate`, `aerospace_titan`):** Starts with `1` worker (`1 + staff`). Team / Equipment Seat Cap = `4 + (infraLv - 1) × 2 + (level - 1)` (ranges from `4` at Lv 1/Infra 1 up to **`101`** at Lv 50/Infra 25). Extra staff above seats add expenses (`+0.07` per worker) with no revenue gain.
  - **`sports` (`sports`):** Team Rating = `min(99, 55 + players × 4 + staff × 2 + (effLv - 1) × 2)`. Team rating caps at `99 OVR`, though `players` (`+0.14` rev / `+0.09` cost factor) and `staff` (`+0.05` rev / `+0.05` cost factor) continue scaling revenue and expenses.
  - **`retail` (`shop`, `clothing`, `factory`, `dealer`, `oil`, `holding`):** Every `fleet` (for `oil`) or `staff` adds `+0.11` to `priceFactor` and `+0.055` to `costFactor`.
  - **`bank` (`bank`):** Purchasing a `Vault Expansion` (`vault`, `15%` of price) directly increments `upgrades.infra` by `+1` (without checking the Lv 25 upgrade limit).

### Business Valuation (`businessValuation`)
Used in **Net Worth** (`100%`) and **Sell Business** (`70%`):
- `Base Price`
- `+ 28% × Base Price × (level - 1)`
- `+ 20% × Base Price × ((infra - 1) + (efficiency - 1))`
- `+ 12% × Base Price × (fleet + staff + players)`

### HQ Visual Progression Tiers
- **Tier 1 — Early Stage:** `Lv 1 – 9`
- **Tier 2 — Growth Stage:** `Lv 10 – 24`
- **Tier 3 — Advanced Stage:** `Lv 25 – 50`

---

## 3. Detailed Breakdown of Every Business (1–17)

### 1. Small retail shop (`shop`)
> *Neighborhood & chain retail store*

- **Category (`kind`):** `retail`
- **Acquisition:** Direct Purchase — **$15,000**
- **Catalog Base Income:** **$500/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$1,076/hr**, Expenses **$688/hr**, Net **$388/hr**
- **Auto-Manager Cost:** **$22,500** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Local store* → Tier 2 (Lv 10–24): *Supermarket* → Tier 3 (Lv 25–50): *Retail complex*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Store Expansion** | Expand floor space and checkout lanes | **50** | $6,000 | $37.92M | $227.48M | 1m → 17m 48s |
| `infra` | **Cold Chain & Storage** | Increase backroom inventory capacity and reduce spoilage | **25** | $4,500 | $436,002 | $2.40M | 45s → 6m 47s |
| `efficiency` | **POS & Inventory AI** | Automate restocking and reduce operating overhead | **20** | $5,250 | $291,434 | $1.44M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Cashiers & Clerks** | `staff` | 15% | $2,250 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `markup` | **Price Markup** | 5% – 80% | 1% | **25%** | Higher markup increases margin per item but lowers customer demand. |
| `inventory` | **Stock Level** | 20% – 100% | 5% | **80%** | Insufficient stock caps sales; excess stock adds holding costs. |

#### Supply Chain Eligibility
- **Can Buy From:** **IT & Automation Services** (-15% operating expenses & +8% revenue); **Wholesale Manufacturing** (+10% retail margin & -10% COGS); **Freight & Logistics Contract** (-12% logistics costs & +5% revenue)

### 2. Taxi company (`taxi`)
> *Urban passenger transport fleet*

- **Category (`kind`):** `fleet`
- **Acquisition:** Direct Purchase — **$30,000**
- **Catalog Base Income:** **$1,100/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$1,895/hr**, Expenses **$517/hr**, Net **$1,378/hr**
- **Auto-Manager Cost:** **$45,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Parking lot* → Tier 2 (Lv 10–24): *Fleet garage* → Tier 3 (Lv 25–50): *Dispatch headquarters*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Dispatch Network** | Expand city operating zones and ride volume | **50** | $12,000 | $75.84M | $454.96M | 1m → 17m 48s |
| `infra` | **Garage & Service Bay** | Support larger fleets and cut vehicle maintenance costs | **25** | $9,600 | $930,138 | $5.11M | 45s → 6m 47s |
| `efficiency` | **Route Optimization App** | Boost driver utilization and cut empty-mile fuel burn | **20** | $10,500 | $582,867 | $2.87M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `fleet` | **Taxi Vehicles** | `cars` | 15% | $4,500 | Active units capped by min(Vehicles, Drivers, Fleet Bay Cap). Bay cap: `6 + (infra-1)*3 + (level-1)*2` (max 176). |
| `staff` | **Licensed Drivers** | `drivers` | 8% | $2,400 | Must match Vehicle count and stay within Fleet Bay Cap for full utilization. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Fare Multiplier** | 0.6x – 2x | 0.05x | **1x** | Higher fares boost revenue per ride but reduce passenger demand. |

#### Supply Chain Eligibility
- **Can Buy From:** **Fuel & Energy Supply** (-18% operating expenses & +6% efficiency)

### 3. Transportation company (`transport`)
> *Regional freight & logistics hauler*

- **Category (`kind`):** `fleet`
- **Acquisition:** Direct Purchase — **$75,000**
- **Catalog Base Income:** **$2,500/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$4,523/hr**, Expenses **$1,175/hr**, Net **$3,348/hr**
- **Auto-Manager Cost:** **$112,500** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Truck yard* → Tier 2 (Lv 10–24): *Distribution depot* → Tier 3 (Lv 25–50): *Regional logistics hub*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Regional Hubs** | Unlock higher-paying freight corridors | **50** | $30,000 | $189.59M | $1.14B | 1m → 17m 48s |
| `infra` | **Warehouse & Docks** | Increase cargo staging and fleet capacity | **25** | $24,000 | $2.33M | $12.79M | 50s → 7m 33s |
| `efficiency` | **Telematics & Fuel Tech** | Lower fuel & maintenance cost per kilometer | **20** | $26,250 | $1.46M | $7.18M | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `fleet` | **Cargo Trucks** | `trucks` | 15% | $11,250 | Active units capped by min(Vehicles, Drivers, Fleet Bay Cap). Bay cap: `6 + (infra-1)*3 + (level-1)*2` (max 176). |
| `staff` | **Haulage Drivers** | `drivers` | 8% | $6,000 | Must match Vehicle count and stay within Fleet Bay Cap for full utilization. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Freight Rate** | 0.7x – 1.8x | 0.05x | **1.05x** | Higher rates increase per-contract revenue but reduce shippers. |

#### Supply Chain Eligibility
- **Can Supply:** **Freight & Logistics Contract** (+4% freight contract revenue)
- **Can Buy From:** **Fuel & Energy Supply** (-18% operating expenses & +6% efficiency)

### 4. Construction company (`construction`)
> *Commercial & residential contractor*

- **Category (`kind`):** `project`
- **Acquisition:** Direct Purchase — **$90,000**
- **Catalog Base Income:** **$1,800/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$3,913/hr**, Expenses **$756/hr**, Net **$3,157/hr**
- **Auto-Manager Cost:** **$135,000** (`upgrade`, `project`, `paused`)
- **Special Action (`Start Contract`):** Cost **$18,000** · Duration **5m** · Payout **$27,000** (Net Profit **+$9,000**)
- **HQ Progression:** Tier 1 (Lv 1–9): *Small site* → Tier 2 (Lv 10–24): *Large construction project* → Tier 3 (Lv 25–50): *Infrastructure complex*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Contractor License** | Qualify for larger, higher-margin builds | **50** | $36,000 | $227.51M | $1.36B | 1m → 17m 48s |
| `infra` | **Heavy Machinery Yard** | Cranes and excavators speed up builds and cut rental costs | **25** | $31,500 | $3.05M | $16.78M | 55s → 8m 18s |
| `efficiency` | **BIM & Prefab Systems** | Reduce material waste and labor overruns | **20** | $31,500 | $1.75M | $8.62M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Workers & Engineers** | `crew` | 15% | $13,500 | Active team capped by Seat Cap: `4 + (infra-1)*2 + (level-1)` (max 101). |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `margin` | **Contract Bid Margin** | 5% – 45% | 1% | **20%** | Aggressive bids win more work; high margins risk losing bids. |

#### Supply Chain Eligibility
- **Can Buy From:** **Freight & Logistics Contract** (-12% logistics costs & +5% revenue)

### 5. IT company (`it`)
> *Enterprise software & cloud studio*

- **Category (`kind`):** `project`
- **Acquisition:** Direct Purchase — **$120,000**
- **Catalog Base Income:** **$3,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$5,793/hr**, Expenses **$1,260/hr**, Net **$4,533/hr**
- **Auto-Manager Cost:** **$180,000** (`upgrade`, `project`, `paused`)
- **Special Action (`Launch Sprint`):** Cost **$24,000** · Duration **5m** · Payout **$36,000** (Net Profit **+$12,000**)
- **HQ Progression:** Tier 1 (Lv 1–9): *Startup office* → Tier 2 (Lv 10–24): *Technology campus* → Tier 3 (Lv 25–50): *Global headquarters*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Studio Scale** | Take on larger enterprise SaaS & AI clients | **50** | $48,000 | $303.35M | $1.82B | 1m → 17m 48s |
| `infra` | **Cloud & Dev Infrastructure** | Increase team seat capacity and uptime | **25** | $36,000 | $3.49M | $19.18M | 45s → 6m 47s |
| `efficiency` | **CI/CD & AI Tooling** | Boost developer velocity and cut bug-fix overhead | **20** | $42,000 | $2.33M | $11.49M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Developers & Designers** | `devs` | 15% | $18,000 | Active team capped by Seat Cap: `4 + (infra-1)*2 + (level-1)` (max 101). |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Hourly Billing Rate** | 0.7x – 1.8x | 0.05x | **1.05x** | Higher billing rates raise revenue per dev but reduce client demand. |

#### Supply Chain Eligibility
- **Can Supply:** **IT & Automation Services** (+5% enterprise SaaS revenue)

### 6. Bank (`bank`)
> *Commercial deposits, lending & reserves*

- **Category (`kind`):** `bank`
- **Acquisition:** Direct Purchase — **$500,000**
- **Catalog Base Income:** **$12,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$2,185/hr**, Expenses **$1,337/hr**, Net **$848/hr**
- **Auto-Manager Cost:** **$750,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Local branch* → Tier 2 (Lv 10–24): *Corporate bank* → Tier 3 (Lv 25–50): *Banking skyscraper*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Charter & Branches** | Expand customer base and lending reach | **50** | $200,000 | $1.26B | $7.58B | 1m → 17m 48s |
| `infra` | **Vault & Reserve Expansion** | Increase maximum deposits and cash reserve capacity | **25** | $125,000 | $12.11M | $66.59M | 50s → 7m 33s |
| `efficiency` | **Risk & Underwriting AI** | Lower loan default risk and operating overhead | **20** | $175,000 | $9.71M | $47.87M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `vault` | **Vault Expansion** | `vaults` | 15% | $75,000 | Buying a vault immediately raises `infra` level by +1. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `deposit` | **Deposit Interest Rate** | 1% – 12% | 0.1% | **4.5%** | Higher deposit rates attract more customer deposits but increase interest expense. |
| `loan` | **Loan Interest Rate** | 2% – 22% | 0.1% | **10.5%** | Higher loan rates earn more per loan but reduce borrower demand and raise default risk. |

#### Supply Chain Eligibility
- **Can Buy From:** **IT & Automation Services** (-15% operating expenses & +8% revenue)

### 7. Clothing brand (`clothing`)
> *Apparel design, manufacturing & retail*

- **Category (`kind`):** `retail`
- **Acquisition:** Direct Purchase — **$250,000**
- **Catalog Base Income:** **$8,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$17,455/hr**, Expenses **$11,220/hr**, Net **$6,235/hr**
- **Auto-Manager Cost:** **$375,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Boutique* → Tier 2 (Lv 10–24): *Garment studio* → Tier 3 (Lv 25–50): *Fashion campus*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Flagship Boutiques** | Expand retail presence and seasonal collections | **50** | $100,000 | $631.97M | $3.79B | 1m → 17m 48s |
| `infra` | **Automated Garment Mills** | Lower unit manufacturing costs and boost output | **25** | $80,000 | $7.75M | $42.62M | 50s → 7m 33s |
| `efficiency` | **Brand Marketing Studio** | Build brand reputation and customer loyalty | **20** | $87,500 | $4.86M | $23.94M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Designers & Retail Staff** | `staff` | 15% | $37,500 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `markup` | **Retail Markup** | 10% – 90% | 2% | **35%** | Premium pricing boosts margins if marketing supports demand. |
| `marketing` | **Marketing Spend** | 0% – 100% | 5% | **35%** | Drives brand demand, but excessive ad spend erodes net profit. |

#### Supply Chain Eligibility
- **Can Buy From:** **IT & Automation Services** (-15% operating expenses & +8% revenue); **Wholesale Manufacturing** (+10% retail margin & -10% COGS)

### 8. Factory (`factory`)
> *Industrial mass manufacturing plant*

- **Category (`kind`):** `retail`
- **Acquisition:** Direct Purchase — **$400,000**
- **Catalog Base Income:** **$10,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$18,437/hr**, Expenses **$16,600/hr**, Net **$1,837/hr**
- **Auto-Manager Cost:** **$600,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Workshop* → Tier 2 (Lv 10–24): *Assembly plant* → Tier 3 (Lv 25–50): *Automated factory*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Assembly Lines** | Add production lines and bulk buyer contracts | **50** | $160,000 | $1.01B | $6.07B | 1m → 17m 48s |
| `infra` | **Power & Robotics** | Reduce electricity waste and increase machinery uptime | **25** | $136,000 | $13.18M | $72.45M | 55s → 8m 18s |
| `efficiency` | **Lean Supply Chain** | Negotiate cheaper raw materials and faster turnover | **20** | $140,000 | $7.77M | $38.30M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Plant Operators** | `workers` | 15% | $60,000 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `output` | **Production Utilization** | 20% – 100% | 5% | **80%** | Running near 100% without enough workers/machinery spikes maintenance. |
| `markup` | **Wholesale Margin** | 5% – 60% | 1% | **22%** | Higher wholesale prices lower bulk order volume. |

#### Supply Chain Eligibility
- **Can Supply:** **Wholesale Manufacturing** (+5% wholesale output revenue)
- **Can Buy From:** **IT & Automation Services** (-15% operating expenses & +8% revenue); **Freight & Logistics Contract** (-12% logistics costs & +5% revenue)

### 9. Car dealership (`dealer`)
> *New & luxury automotive showroom*

- **Category (`kind`):** `retail`
- **Acquisition:** Direct Purchase — **$300,000**
- **Catalog Base Income:** **$9,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$16,930/hr**, Expenses **$12,330/hr**, Net **$4,600/hr**
- **Auto-Manager Cost:** **$450,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Small lot* → Tier 2 (Lv 10–24): *Premium showroom* → Tier 3 (Lv 25–50): *Automotive complex*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Showroom Expansion** | Display more vehicles and attract high-net-worth buyers | **50** | $120,000 | $758.37M | $4.55B | 1m → 17m 48s |
| `infra` | **Service & Detailing Wing** | Add post-sale service revenue and cut lot upkeep | **25** | $90,000 | $8.72M | $47.95M | 45s → 6m 47s |
| `efficiency` | **Auto Financing Desk** | Boost buyer conversion and inventory turnover | **20** | $105,000 | $5.83M | $28.72M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Sales Specialists** | `sales` | 15% | $45,000 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `markup` | **Dealer Markup** | 5% – 50% | 1% | **18%** | High dealer markups increase profit per car but slow turnover. |
| `inventory` | **Lot Inventory** | 20% – 100% | 5% | **75%** | More inventory boosts selection, but unsold cars cost upkeep. |

#### Supply Chain Eligibility
- **Can Buy From:** **IT & Automation Services** (-15% operating expenses & +8% revenue); **Wholesale Manufacturing** (+10% retail margin & -10% COGS)

### 10. Shipping company (`shipping`)
> *Global maritime container & cargo fleet*

- **Category (`kind`):** `fleet`
- **Acquisition:** Direct Purchase — **$1,000,000**
- **Catalog Base Income:** **$30,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$54,273/hr**, Expenses **$14,100/hr**, Net **$40,173/hr**
- **Auto-Manager Cost:** **$1,500,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Small dock* → Tier 2 (Lv 10–24): *Cargo terminal* → Tier 3 (Lv 25–50): *International port*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Port Terminal Rights** | Access major international shipping lanes | **50** | $400,000 | $2.53B | $15.17B | 1m → 17m 48s |
| `infra` | **Drydock & Cranes** | Speed up turnaround and lower hull maintenance | **25** | $340,000 | $32.94M | $181.14M | 55s → 8m 18s |
| `efficiency` | **Hybrid Propulsion** | Cut bunker fuel burn across ocean routes | **20** | $350,000 | $19.43M | $95.74M | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `fleet` | **Cargo Vessels** | `ships` | 15% | $150,000 | Active units capped by min(Vehicles, Drivers, Fleet Bay Cap). Bay cap: `6 + (infra-1)*3 + (level-1)*2` (max 176). |
| `staff` | **Maritime Crew** | `crew` | 8% | $80,000 | Must match Vehicle count and stay within Fleet Bay Cap for full utilization. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Container Rate** | 0.7x – 1.8x | 0.05x | **1.05x** | Balances per-TEU revenue against global shipper demand. |

#### Supply Chain Eligibility
- **Can Supply:** **Freight & Logistics Contract** (+4% freight contract revenue)
- **Can Buy From:** **Fuel & Energy Supply** (-18% operating expenses & +6% efficiency)

### 11. Oil and gas company (`oil`)
> *Upstream drilling, reserves & refining*

- **Category (`kind`):** `retail`
- **Acquisition:** Direct Purchase — **$5,000,000**
- **Catalog Base Income:** **$140,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$203,000/hr**, Expenses **$205,450/hr**, Net **-$2,450/hr** *(requires initial upgrades/rigs/engineers to turn profitable)*
- **Auto-Manager Cost:** **$7,500,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Single rig* → Tier 2 (Lv 10–24): *Oil field* → Tier 3 (Lv 25–50): *Refinery complex*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Drilling Concessions** | Unlock deeper, higher-yield oil & gas reserves | **50** | $2,000,000 | $12.64B | $75.83B | 1m → 17m 48s |
| `infra` | **Refinery & Pipelines** | Refine crude into higher-margin fuel products | **25** | $1,750,000 | $169.56M | $932.31M | 1m → 9m 3s |
| `efficiency` | **Seismic & Rig Tech** | Reduce extraction cost per barrel and rig downtime | **20** | $1,750,000 | $97.14M | $478.72M | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `fleet` | **Oil Wells & Rigs** | `rigs` | 15% | $750,000 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |
| `staff` | **Petroleum Engineers** | `engineers` | 8% | $400,000 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `output` | **Extraction Rate** | 20% – 100% | 5% | **75%** | Over-pumping beyond refinery capacity wastes extraction costs. |

#### Supply Chain Eligibility
- **Can Supply:** **Fuel & Energy Supply** (+4% wholesale fuel revenue)
- **Can Buy From:** **Freight & Logistics Contract** (-12% logistics costs & +5% revenue)

### 12. Sports club (`sports`)
> *Professional franchise, stadium & sponsors*

- **Category (`kind`):** `sports`
- **Acquisition:** Direct Purchase — **$750,000**
- **Catalog Base Income:** **$15,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$17,484/hr**, Expenses **$5,400/hr**, Net **$12,084/hr**
- **Auto-Manager Cost:** **$1,125,000** (`upgrade`, `project`, `paused`)
- **Special Action (`Play Match`):** Cost **$150,000** · Duration **5m** · Payout **$225,000** (Net Profit **+$75,000**)
- **HQ Progression:** Tier 1 (Lv 1–9): *Training ground* → Tier 2 (Lv 10–24): *Stadium* → Tier 3 (Lv 25–50): *International sports complex*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **League Prestige** | Attract bigger TV deals and corporate sponsors | **50** | $300,000 | $1.90B | $11.37B | 1m → 17m 48s |
| `infra` | **Stadium & Training** | Expand seat capacity and boost player development | **25** | $262,500 | $25.43M | $139.85M | 55s → 8m 18s |
| `efficiency` | **Sports Science & Scouting** | Increase team rating and cut injury/wage waste | **20** | $262,500 | $14.57M | $71.81M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `players` | **Star Players** | `players` | 15% | $112,500 | Boosts Team Rating (+4 OVR/player, capped at 99 OVR) and ticket demand/revenue. |
| `staff` | **Coaching Staff** | `coaches` | 8% | $60,000 | Boosts Team Rating (+2 OVR/coach) and revenue multiplier (+5% per coach). |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Ticket Price** | 0.6x – 2x | 0.05x | **1x** | Expensive tickets raise per-seat revenue but lower stadium attendance. |

### 13. Holding company (`holding`)
> *Multi-sector corporate conglomerate*

- **Category (`kind`):** `retail`
- **Acquisition:** **Direct Purchase** ($10,000,000) OR **Merger** (Requires `bank` + `it` + `construction` at **Lv 5+**, Cost: **$1,000,000**, Duration: **1h**)
- **Catalog Base Income:** **$400,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$580,000/hr**, Expenses **$512,000/hr**, Net **$68,000/hr**
- **Auto-Manager Cost:** **$15,000,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Corporate office* → Tier 2 (Lv 10–24): *Treasury headquarters* → Tier 3 (Lv 25–50): *Global corporate campus*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Portfolio Expansion** | Acquire stakes in profitable subsidiary sectors | **50** | $4,000,000 | $25.28B | $151.65B | 1m → 17m 48s |
| `infra` | **Treasury & HQ** | Centralize capital allocation across subsidiaries | **25** | $3,200,000 | $310.05M | $1.70B | 55s → 8m 18s |
| `efficiency` | **Executive Synergy** | Cut corporate overhead and boost subsidiary margins | **20** | $3,500,000 | $194.29M | $957.45M | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Managing Directors** | `execs` | 15% | $1,500,000 | Uncapped (`buyExtra`); increases valuation by +12% of base price per unit. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `margin` | **Management Fee** | 5% – 35% | 1% | **15%** | Excessive HQ fees slow subsidiary growth; balanced fees maximize net return. |

#### Supply Chain Eligibility
- **Can Buy From:** **IT & Automation Services** (-15% operating expenses & +8% revenue)

### 14. Space agency (`space`)
> *Orbital launch, satellites & deep-space contracts*

- **Category (`kind`):** `project`
- **Acquisition:** Direct Purchase — **$20,000,000**
- **Catalog Base Income:** **$600,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$1,029,854/hr**, Expenses **$252,000/hr**, Net **$777,854/hr**
- **Auto-Manager Cost:** **$30,000,000** (`upgrade`, `project`, `paused`)
- **Special Action (`Launch Mission`):** Cost **$4,000,000** · Duration **5m** · Payout **$6,000,000** (Net Profit **+$2,000,000**)
- **HQ Progression:** Tier 1 (Lv 1–9): *Research centre* → Tier 2 (Lv 10–24): *Launch facility* → Tier 3 (Lv 25–50): *Spaceport*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Orbital Contracts** | Secure commercial satellite and defense launches | **50** | $8,000,000 | $50.56B | $303.31B | 1m → 17m 48s |
| `infra` | **Launch Pads & Hangars** | Support rapid rocket turnarounds and heavy payloads | **25** | $7,000,000 | $678.23M | $3.73B | 1m → 9m 3s |
| `efficiency` | **Reusable Boosters** | Dramatically cut per-launch fuel and hardware costs | **20** | $7,000,000 | $388.58M | $1.91B | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Aerospace Engineers** | `engineers` | 15% | $3,000,000 | Active team capped by Seat Cap: `4 + (infra-1)*2 + (level-1)` (max 101). |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `output` | **Launch Cadence** | 20% – 100% | 5% | **70%** | High cadence increases revenue but requires matching engineers and pads. |

### 15. Global Logistics Corp (`logistics_empire`)
> *Merged global road, taxi & ocean logistics empire*

- **Category (`kind`):** `fleet`
- **Acquisition:** **Merger Only** (Requires `taxi` + `transport` + `shipping` at **Lv 3+**, Merger Cost: **$500,000**, Duration: **30m**)
- **Catalog Base Income:** **$85,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$153,773/hr**, Expenses **$39,950/hr**, Net **$113,823/hr**
- **Auto-Manager Cost:** **$3,750,000** (`upgrade`, `paused`)
- **HQ Progression:** Tier 1 (Lv 1–9): *Regional network* → Tier 2 (Lv 10–24): *Multimodal terminal* → Tier 3 (Lv 25–50): *Global logistics command centre*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Port Terminal Rights** | Access major international shipping lanes | **50** | $1,000,000 | $6.32B | $37.91B | 1m → 17m 48s |
| `infra` | **Drydock & Cranes** | Speed up turnaround and lower hull maintenance | **25** | $850,000 | $82.36M | $452.84M | 55s → 8m 18s |
| `efficiency` | **Hybrid Propulsion** | Cut bunker fuel burn across ocean routes | **20** | $875,000 | $48.57M | $239.36M | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `fleet` | **Cargo Vessels** | `ships` | 15% | $375,000 | Active units capped by min(Vehicles, Drivers, Fleet Bay Cap). Bay cap: `6 + (infra-1)*3 + (level-1)*2` (max 176). |
| `staff` | **Maritime Crew** | `crew` | 8% | $200,000 | Must match Vehicle count and stay within Fleet Bay Cap for full utilization. |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Container Rate** | 0.7x – 1.8x | 0.05x | **1.05x** | Balances per-TEU revenue against global shipper demand. |

#### Supply Chain Eligibility
- **Can Supply:** **Fuel & Energy Supply** (+4% wholesale fuel revenue); **Freight & Logistics Contract** (+4% freight contract revenue)
- **Can Buy From:** **Fuel & Energy Supply** (-18% operating expenses & +6% efficiency)

### 16. Apex Tech Conglomerate (`tech_conglomerate`)
> *Merged software, engineering & industrial powerhouse*

- **Category (`kind`):** `project`
- **Acquisition:** **Merger Only** (Requires `it` + `construction` + `factory` at **Lv 4+**, Merger Cost: **$800,000**, Duration: **45m**)
- **Catalog Base Income:** **$140,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$270,337/hr**, Expenses **$58,800/hr**, Net **$211,537/hr**
- **Auto-Manager Cost:** **$6,000,000** (`upgrade`, `project`, `paused`)
- **Special Action (`Launch Sprint`):** Cost **$800,000** · Duration **5m** · Payout **$1,200,000** (Net Profit **+$400,000**)
- **HQ Progression:** Tier 1 (Lv 1–9): *Engineering campus* → Tier 2 (Lv 10–24): *R&D complex* → Tier 3 (Lv 25–50): *Global technology HQ*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Studio Scale** | Take on larger enterprise SaaS & AI clients | **50** | $1,600,000 | $10.11B | $60.66B | 1m → 17m 48s |
| `infra` | **Cloud & Dev Infrastructure** | Increase team seat capacity and uptime | **25** | $1,200,000 | $116.27M | $639.30M | 45s → 6m 47s |
| `efficiency` | **CI/CD & AI Tooling** | Boost developer velocity and cut bug-fix overhead | **20** | $1,400,000 | $77.72M | $382.98M | 50s → 6m 5s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Developers & Designers** | `devs` | 15% | $600,000 | Active team capped by Seat Cap: `4 + (infra-1)*2 + (level-1)` (max 101). |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `fare` | **Hourly Billing Rate** | 0.7x – 1.8x | 0.05x | **1.05x** | Higher billing rates raise revenue per dev but reduce client demand. |

#### Supply Chain Eligibility
- **Can Supply:** **IT & Automation Services** (+5% enterprise SaaS revenue); **Wholesale Manufacturing** (+5% wholesale output revenue)

### 17. Orbital Aerospace Group (`aerospace_titan`)
> *Merged energy, holding & orbital aerospace titan*

- **Category (`kind`):** `project`
- **Acquisition:** **Merger Only** (Requires `oil` + `space` + `holding` at **Lv 5+**, Merger Cost: **$5,000,000**, Duration: **1.5h**)
- **Catalog Base Income:** **$1,800,000/hr**
- **Neutral Lv 1 Simulation (defaults, 0 extras):** Revenue **$3,089,561/hr**, Expenses **$756,000/hr**, Net **$2,333,561/hr**
- **Auto-Manager Cost:** **$75,000,000** (`upgrade`, `project`, `paused`)
- **Special Action (`Launch Mission`):** Cost **$10,000,000** · Duration **5m** · Payout **$15,000,000** (Net Profit **+$5,000,000**)
- **HQ Progression:** Tier 1 (Lv 1–9): *Orbital research hub* → Tier 2 (Lv 10–24): *Launch complex* → Tier 3 (Lv 25–50): *Aerospace command centre*

#### Upgrades
| Key | Name | Description | Max Lv | Lv 1→2 Cost | Final Upgrade Cost | Total Cost to Max | Duration (Lv 1→Max) |
|---|---|---|---:|---:|---:|---:|---|
| `level` | **Orbital Contracts** | Secure commercial satellite and defense launches | **50** | $20,000,000 | $126.39B | $758.27B | 1m → 17m 48s |
| `infra` | **Launch Pads & Hangars** | Support rapid rocket turnarounds and heavy payloads | **25** | $17,500,000 | $1.70B | $9.32B | 1m → 9m 3s |
| `efficiency` | **Reusable Boosters** | Dramatically cut per-launch fuel and hardware costs | **20** | $17,500,000 | $971.45M | $4.79B | 55s → 6m 42s |

#### Employees, Fleet & Unit Purchases (`buyExtra`)
| Purchase Key | Label | Unit | Cost (% of Base Price) | Exact Cost / Unit | Operational Note |
|---|---|---|---:|---:|---|
| `staff` | **Aerospace Engineers** | `engineers` | 15% | $7,500,000 | Active team capped by Seat Cap: `4 + (infra-1)*2 + (level-1)` (max 101). |

#### Management Controls
| Key | Label | Range | Step | Default | Effect Tip |
|---|---|---|---:|---:|---|
| `output` | **Launch Cadence** | 20% – 100% | 5% | **70%** | High cadence increases revenue but requires matching engineers and pads. |

---

## 4. Mergers, Supply Chains, Global Branches, Research & Market Modifiers

### Mergers (`catalog.mergers`)
| Output ID | Merger Name | Required Businesses | Min Level Each | Cost | Duration |
|---|---|---|---:|---:|---|
| `logistics_empire` | **Global Logistics Corp** | `taxi` + `transport` + `shipping` | Lv 3 | $500,000 | 30m |
| `tech_conglomerate` | **Apex Tech Conglomerate** | `it` + `construction` + `factory` | Lv 4 | $800,000 | 45m |
| `holding` | **Financial Holding Empire** | `bank` + `it` + `construction` | Lv 5 | $1,000,000 | 1h |
| `aerospace_titan` | **Orbital Aerospace Group** | `oil` + `space` + `holding` | Lv 5 | $5,000,000 | 1.5h |

### Supply Chain Contracts (`MAX_SUPPLIER_CONTRACTS = 3` per supplier)
Capped per business at `+45%` revenue (`1.45×`) and `-40%` expenses (`0.60×`).
| ID | Name | Suppliers | Buyers | Buyer Effect | Supplier Bonus |
|---|---|---|---|---|---|
| `fuel_supply` | **Fuel & Energy Supply** | `oil`, `logistics_empire` | `taxi`, `transport`, `shipping`, `logistics_empire` | -18% operating expenses & +6% efficiency | +4% wholesale fuel revenue |
| `tech_automation` | **IT & Automation Services** | `it`, `tech_conglomerate` | `bank`, `factory`, `shop`, `clothing`, `dealer`, `holding` | -15% operating expenses & +8% revenue | +5% enterprise SaaS revenue |
| `goods_wholesale` | **Wholesale Manufacturing** | `factory`, `tech_conglomerate` | `shop`, `clothing`, `dealer` | +10% retail margin & -10% COGS | +5% wholesale output revenue |
| `logistics_delivery` | **Freight & Logistics Contract** | `transport`, `shipping`, `logistics_empire` | `factory`, `construction`, `oil`, `shop` | -12% logistics costs & +5% revenue | +4% freight contract revenue |

### Global Branches (`WORLD_REGIONS`)
Each business can open up to 1 branch per city (`cost = basePrice × costMult`); bonuses stack additively.
| Region ID | City | Cost (% of Base Price) | Revenue Modifier | Expense Modifier | Notes |
|---|---|---:|---:|---:|---|
| `nyc` | **New York** | 35% | +18% | +12% | High consumer demand, higher wages & taxes |
| `lon` | **London** | 30% | +14% | +9% | Strong global finance & services hub |
| `dxb` | **Dubai** | 40% | +16% | +4% | Low corporate tax, luxury & trade demand |
| `sgp` | **Singapore** | 32% | +15% | +6% | Asia-Pacific logistics & fintech gateway |
| `tyo` | **Tokyo** | 34% | +13% | +8% | High-tech & precision consumer market |
| `mum` | **Mumbai** | 20% | +10% | -4% | Rapid urban growth & competitive labor costs |

### R&D Technology Tree (`RESEARCH_NODES`)
Applies globally across all owned businesses:
| ID | Name | Prerequisites | Cost | Duration | Revenue Mult | Expense Mult |
|---|---|---|---:|---|---:|---:|
| `automation` | **Automated Operations** | None | $50,000 | 10m | 1× | 0.94× |
| `ai_analytics` | **AI Demand Analytics** | `automation` | $150,000 | 20m | 1.08× | 1× |
| `supply_opt` | **Smart Supply Routing** | `automation` | $300,000 | 30m | 1.06× | 0.96× |
| `fintech` | **FinTech Core** | `ai_analytics` | $500,000 | 45m | 1.06× | 1× |
| `green_energy` | **Renewable Energy Grid** | `supply_opt` | $1,000,000 | 1h | 1× | 0.92× |
| `robotics` | **Autonomous Robotics** | `ai_analytics`, `green_energy` | $2,500,000 | 1.5h | 1.12× | 1× |

### Boosters (`catalog.boosters`) & Economy Cycles
- **Boosters (Revenue-only multipliers):**
  - **Double business income** (`double`): `2×` revenue for **6h** (scope: `business`)
  - **Global business +30%** (`global`): `1.3×` revenue for **4h** (scope: `global`)
  - **Special business +10%** (`special`): `1.1×` revenue for **4h** (scope: `business`)
- **Economy Cycles (`2h` deterministic rotation):**
  - **Balanced Market** (`steady`): Stable consumer demand and normal credit conditions across all sectors.
  - **Tech & AI Boom** (`tech_rally`): Enterprise software and aerospace demand surges (+22% IT & Space revenue).
  - **Energy & Oil Surge** (`oil_shock`): Crude prices spike (+28% Oil revenue), increasing Fleet & Shipping fuel expenses (+18%).
  - **Real Estate Boom** (`housing_boom`): High urban occupancy boosts Real Estate rent (+18%) and Construction demand (+20%).
  - **Credit Crunch & Slowdown** (`recession`): Tighter spending reduces retail & transport demand (-14%), testing profit margins.
  - **Global Economic Expansion** (`boom`): Strong consumer confidence lifts business revenue (+12%) and demand across sectors.
- **AI Rivals (`4h` sector cycle):** Each sector faces a rotating AI rival (`20%–36%` share) applying a `0.95×` to `1.05×` revenue demand multiplier.
