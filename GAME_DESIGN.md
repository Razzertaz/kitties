# Kitties — current game design

This describes implemented gameplay, not a roadmap. Use it for brainstorming and design discussions; verify exact behavior against the source before implementing changes.

## Experience and goals

A cozy English-language, single-player harbor café with original SVG cats and scenery. The core loop is care → breed → discover coats → find homes → reinvest in upgrades. Start with 30 coins, Pip (male), Poppy (female), one 15-seat room and two album photos. Complete the 480-photo album to win; collecting all 50 achievements is a separate goal. Guest stories, room expansion and cosmetic projects provide additional progression.

## Genetics and breeding

Eight inherited loci, in order B D A L S O P C. B, D, A, L, S, P and C are diploid autosomal loci. O is X-linked: females have OO, Oo or oo; males have O– or o– (one allele plus a blank second position). Sons inherit O/o only from their mother; daughters inherit one allele from each parent. Only female Oo cats are tortoiseshell.

| Locus | Expression |
| --- | --- |
| B | B dominant black base; bb chocolate |
| D | D normal intensity; dd dilute (blue/lilac/cream) |
| A | A tabby; aa solid |
| L | L short hair; ll long hair |
| S | Ss no white, ss socks, SS blaze |
| O | Female oo non-orange, OO red/cream (masks B), Oo tortoiseshell mix; male o– non-orange or O– red/cream |
| P | PP marbled, Pp striped, pp spotted |
| C | CC and Cc non-colorpoint; cc colorpoint (Siamese pattern) |

Ten color groups × four visible coats (solid or one of three tabby patterns) × two lengths × three white markings × two colorpoint states = 480 visible phenotypes. There are 6,561 female and 4,374 male genotypes. The O draw has four equally likely outcomes, combining either maternal allele with the paternal X or Y. P has three distinct outcomes: PP marbled, Pp striped, and pp spotted. C has two visible outcomes: CC/Cc are non-colorpoint and cc is colorpoint. The album has separate Standard and Colorpoint collections of 240 each. Colorpoints have blue eyes and tinted body fur with darker ears, mask, paws and tail. The mask and tail retain tabby and tortoiseshell markings. AA and Aa show the pattern. With aa the P pair is inherited but hidden, including on red and patched cats. All P pairs then count as one photo, with their odds combined. Pattern requests only accept tabbies. Tortoiseshell pattern names include torbie and calico. Five base cats cost 12 coins each with selectable sex. Each new game selects two different genotypes from the non-orange Miso shop line using the new-game seed, so their genotypes are repeatable within a save but vary between new games. Both starters follow shop rules: Ss and Pp are fixed; B, D, A, L and C use only the shop's available pairs; and neither starter carries the orange allele (o– for Pip, oo for Poppy). The shop sells black, chocolate and red cats. Each base purchase advances all five offers. Each line cycles through all 72 combinations of BB/Bb/bb, DD/Dd, AA/Aa/aa, LL/Ll and CC/Cc; shop cats always have Ss and Pp. Both LL and Ll are always available. Saffron always has OO (O– for males), the other four oo (o– for males). Both D states and both C states are always available. Buying Saffron followed by Mist of the opposite sex always allows fully mixed offspring. Long hair, dilution, marbled and spotted tabbies, white socks and blazes, and colorpoints require breeding before album repurchase. Cards show visible traits including absence of colorpoint. Select the genes for carrier and hidden trait details. The Six Base Colors achievement requires at least one collected coat in each of the six base color groups: Black, Blue, Chocolate, Lilac, Red and Cream. The original reference genotypes used to define the five shop lines follow.

| Base | Genotype |
| --- | --- |
| Miso | BB DD aa Ll ss oo Pp Cc |
| Cinnamon | bb DD AA Ll Ss oo Pp Cc |
| Truffle | bb DD aa Ll ss oo Pp Cc |
| Mist | BB Dd AA Ll Ss oo Pp Cc |
| Saffron | bb DD aa Ll ss OO Pp Cc |

Breeding requires two distinct adults of opposite sex, both fed and petted, a rested mother and available capacity. Parents lose both care flags after breeding. Mother rests 20 seconds; kittens mature in 60 seconds. One manual feeding can subtract 30 seconds from a born kitten's remaining growth time, even if its bowl was already filled automatically. Large Basket enables litters of up to three, constrained by capacity. Breeding selectors are alphabetical. Target hints rank available pairs by phenotype probability, compatible loci and missing care. Any album coat can be selected as a breeding goal, including collected photos via their detail dialog. A missing coat clears the goal when discovered; a collected coat becomes a persistent repeat goal until cleared or replaced and survives saving/reloading. Clicking an active missing goal again, using Clear Breeding Goal in the Album, photo detail or Breeding dialog clears either type. Each matching kitten for a repeat goal receives a Breeding Goal Met stamp on its birth photo; genuinely new discoveries retain the New in Album stamp. Goals match phenotypes, not exact genotypes. The breeding forecast shows the colorpoint chance and 12 coats per page, putting a reachable goal first. Exact single-kitten odds average male and female offspring probabilities using their sex-specific X-linked inheritance paths; chance of at least one match in n kittens is 1−(1−p)^n.

## Care and room life

Care flags are binary. Petting is a hold gesture until the brush upgrade allows one-tap completion. Feeding takes two seconds; petting has a short finish phase. A per-cat activity lock prevents overlapping eating, petting and playing, including guest and bulk care. Other cats remain available. Pair and café care grant benefits immediately and animate care sequentially. Room/dialog changes do not cancel care. Activity labels must not shift the profile layout. Once Café Care Kit is owned, the shared food bowls in any room activate café-wide care, just like Care for All in Harbor Projects. Both controls are unavailable when all cats are cared for or a cat needing care is busy.

Café Regulars adds up to three seated guests. Every 60 seconds during café or Breeding view, while the tab is visible, each guest cares for a different eligible cat, prioritizing the current room and skipping busy cats. Coffee Upgrade I (150 coins) reduces the shared interval to 30 seconds; Coffee Upgrade II (300 coins, after the first upgrade) reduces it to 10 seconds. Automatic care does not consume the kitten feeding boost.

Yarn Ball starts a rally with up to five awake cats. A kitten can knock the teaspoon off the guests' table, prompting two other available awake cats to play; this can also occur spontaneously after a litter. Reduced motion is supported. Cats also rest and move around room furniture. Room changes shift the harbor view.

## Collection, adoption and guests

The album retains the first discovered genotype and breeding depth for each phenotype even after the cat leaves. Collected cats can be purchased again with selectable sex except that Oo coats are female only. Other coats retain their appearance when the O genotype is adapted to the selected sex. For album pricing the single male allele counts like a matching homozygous pair. Cost = 80 + 60 × min(depth,16) + 25 × minimum number of differing gene pairs from any base genotype. Offspring depth is one plus the greater parental depth.

Ordinary adoption pays 10 coins. Protected cats cannot be adopted, and at least one adult of each sex must remain. Three active guest story slots offer requests for cats born in the café. Each story has three steps, paying 18/26/36 coins plus a rarity bonus. Bonus = round(4 × log2(1/p)), where p is the actual probability of that visible phenotype from its parents. Matching offers are shown alongside ordinary adoption. Each fulfilled request creates a postcard. Completing a story replaces that guest; six initial scripted stories lead into seeded generated stories. Yarn colors unlock after 5, 15 and 30 completed stories.

## Economy and progression

One room holds 15 cats; ten rooms hold 150. Window Bench unlocks additional rooms. Room 2 costs 300 coins and requires 20 photos; each subsequent room adds 35 coins and five required photos. Cats can move between rooms with vacant seats, individually from their profile or together from My Cats. Bulk moves are all-or-nothing if the destination lacks space; selected cats already in the destination stay in their seats.

| Purchase | Coins | Photos | Prerequisite / effect |
| --- | ---: | ---: | --- |
| Base cat | 12 | 0 | Free seat |
| Grooming Brush | 44 | 0 | One-tap petting |
| Yarn Ball | 48 | 0 | Play rallies |
| Café Regulars | 150 | 8 | One guest |
| Second Guest | 250 | 8 | Café Regulars |
| Third Guest | 400 | 8 | Second Guest |
| Coffee Upgrade I | 150 | 0 | Café Regulars; guest care every 30 seconds |
| Coffee Upgrade II | 300 | 0 | Coffee Upgrade I; guest care every 10 seconds |
| Pair Care Tray | 200 | 8 | Brush; care for both parents |
| Window Bench | 270 | 16 | Unlock room purchases |
| Large Basket | 750 | 24 | Larger litters |
| Red Bow / Mint Scarf | 6 each | 0 | Wearable, one cat per accessory |
| Sun Rug / Hanging Plant | 10 each | 0 | Decoration |
| Pair Journal | 180 | 12 | Save three breeding pairs |
| Postcard Rail | 345 | 24 | Display three postcards |
| Café Care Kit | 1000 | 40 | Tray; click the food bowls to care for all cats |
| Golden Hour | 900 | 60 | Sunset |
| Cozy Corner | 1350 | 80 | Bed and optional blanket |
| Starlit Harbor | 1800 | 100 | Night scenery |

## Special cats

Every kitten has an independent cosmetic special-variant roll after ordinary inheritance. Ten non-inheritable overlays have weighted per-kitten chances: Rainbow 1.20%, Golden 0.96%, Cosmic 0.72%, Aurora 0.60%, Frost 0.48%, Sakura 0.36%, Ember 0.24%, Moonlight 0.24%, Prism 0.12%, and Stardust 0.12% (5.04% combined). The original rarity ranking is preserved; these chances are 20% higher than the previous special-coat tuning. The overlay never changes genotype, phenotype, breeding odds or descendants. A special cat keeps its overlay for life; the first discovery of each variant is permanently recorded in a separate Special album tab. A special kitten’s birth dialog explicitly announces “Special cat found!” and names its variant; special cats are identified by name in the profile sidebar, cat lists, breeding parent selectors and cards, pair journal, guest/adoption views and café labels. Special cats have a vivid, individually designed coat treatment: Rainbow has a saturated rainbow sheen and bright stars; Golden has polished gold gradients and jewel-like glints; Cosmic has deep nebula colors, constellations and orbit rings; Aurora has flowing luminous ribbons; Frost has icy blue gradients and crystalline marks; Sakura has pink blossom motifs; Ember has molten orange-red gradients and flame marks; Moonlight has cool lunar blue and a crescent; Prism has iridescent facets and a geometric gem; Stardust has a deep starfield with bright stars and cross-shaped glints. Each design remains visible in standing and curled sleeping poses. The special coat overlay is fully opaque and sits between the original coat colors and the original linework, face and paws; its color-blend treatment preserves the underlying linework; special cats also have the shared purple halo and named special-variant label. The artwork is cosmetic only and never changes genetics. Café name tags are shown only while a cat is selected, hovered or keyboard-focused; special variant names appear with that tag. The same glow is used consistently across views without stacking duplicate effects. Undiscovered album slots and their matching achievements use identical secret labels and reveal no names or silhouettes. Saves migrate from V5 to V6 while preserving all existing cats, genes, photos and achievements.

## Achievements

60 persistent achievements cover first litter, care counts (10/100/500), all six base colors, recessive long hair and dilution, all eight heterozygous loci, Lilac, Blue and Cream kittens, all three tabby patterns, Colorpoint, Spotted and Marbled kittens from two striped parents, Colorpoint from two Cc parents, Tortoiseshell and Tortoiseshell Colorpoint kittens, all-uppercase and all-lowercase offspring genotypes, and a three-kitten litter (A Full House), all white markings, guest requests and stories (3/10/30), four core upgrades, decoration/accessory combination, album milestones (12/30/60/90/480), births (25/100/500), adoptions (25/100), rooms (5/10), simultaneous cats (15/150), regulars, all six Harbor Projects, two dressed cats, three journal pairs, three displayed postcards, album purchase, manual kitten boost and protection. Breeding-specific goals count offspring, not shop cats or album purchases; the game stores discovered bred coat phenotypes, exact offspring genotypes and special parent-to-kitten combinations. Older saves recover evidence from offspring still present in the café. The achievements screen groups goals into Getting Started, Breeding & Genetics, Coat Collection, Care & Growth, Café & Community, Expansion & Style, and Special Discoveries. The ten special-cat achievements remain anonymous until each matching variant is discovered. The achievements button becomes gold with a medal when all are earned. Existing IDs remain stable, and new achievements can be backfilled when save evidence supports them. Achievement notifications include a synthesized chime.

## Interface and persistence

My Cats supports searching and filtering by room, sex, age and genes. Move cats mode supports selecting individual cards or all matches across pages, and choosing a destination with a live free-space check. The Cosmetics shortcut above the café manages owned decorations (rug, plant, cozy corner and blanket), unlocked harbor skies, yarn ball visibility and colors, and opens the postcard rail controls without visiting the Shop. It uses the same saved choices as the Shop across all rooms; cat accessories remain in the individual cat profile. Breeding includes probability guidance and optional hints. The persistent corner tip is derived from live café state: it reports capacity, the active breeding goal, the actual selected parents' care/readiness before the first litter, the affordable Grooming Brush, or current collection/story totals. It uses current cat names and never assumes specific shop cats have been purchased. Settings supports reduced motion, hints and JSON save export/import. Saves use version 6 and localStorage. V3/V4/V5 saves migrate to sex-linked O genotypes for cats and ancestors; male OO/Oo becomes O– and male oo becomes o–. Existing photos and progress are retained. Historical litters keep their original O values for validation and guest rewards. Future litters use the new inheritance rules. Original winners keep their medal and can complete the expanded album. Previews use isolated keys. Existing room assignments are migrated from older capacity layouts. Invalid imports must not overwrite the current café; damaged or blocked storage is handled with warnings and export/recovery options.

## Design guardrails

Preserve the cozy collection loop, meaningful breeding choices, visible genetic diversity, responsive stable layouts, local/offline play and existing saves. Treat these as design guidance, not a prohibition on new ideas. Avoid introducing dependencies or changing established rules accidentally. For exact implementation consult genetics.js, game.js, scene.js and ui.js; acceptance coverage is in tests.js.
