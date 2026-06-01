export const keywords = [
  // ── EVASION ──────────────────────────────────────────────────────────────
  {
    name: "Flying",
    category: "Evasion",
    type: "Keyword Ability",
    reminder: "This creature can't be blocked except by creatures with flying or reach.",
    description:
      "Flying creatures soar above the battlefield. Your opponent can only block them with other creatures that have flying (they also fly) or reach (they can stretch up to grab flyers). Most angels, birds, dragons, and faeries have flying.",
    tip: "Flying is one of the strongest keyword abilities in the game — a creature with flying is very hard to block.",
  },
  {
    name: "Reach",
    category: "Evasion",
    type: "Keyword Ability",
    reminder: "This creature can block creatures with flying.",
    description:
      "A creature with reach can block flying creatures even though it doesn't fly itself. Think of it as a creature tall enough — or with long enough arms, tentacles, or webs — to swat flyers out of the sky. Reach creatures can't fly over blockers themselves.",
    tip: "Reach is most common on large spiders and similar creatures. It's purely defensive — it only helps when blocking.",
  },
  {
    name: "Menace",
    category: "Evasion",
    type: "Keyword Ability",
    reminder: "This creature can't be blocked except by two or more creatures.",
    description:
      "A menacing creature is so threatening that it takes at least two defenders to stop it. Your opponent must assign two or more of their creatures to block it, or it gets through unblocked. This lets it punch through even if your opponent has lots of small creatures.",
    tip: "Great for forcing through damage — your opponent has to choose between letting the creature through or wasting two blockers.",
  },
  {
    name: "Intimidate",
    category: "Evasion",
    type: "Keyword Ability",
    reminder:
      "This creature can't be blocked except by artifact creatures and/or creatures that share a color with it.",
    description:
      "Only artifact creatures (colorless mechanical creatures) or creatures of the same color as the intimidating creature can block it. This ability is no longer used in new sets — it was replaced by Menace — but you'll still see it on older cards.",
    tip: "Older ability — mostly found on cards from 2010–2014.",
  },
  {
    name: "Fear",
    category: "Evasion",
    type: "Keyword Ability",
    reminder:
      "This creature can't be blocked except by artifact creatures and/or black creatures.",
    description:
      "Only artifact creatures or black creatures can block a creature with fear. Similar to intimidate but color-locked to black. A very old ability, retired in favor of intimidate and then menace.",
    tip: "Older ability — mostly found on cards from early Magic sets.",
  },
  {
    name: "Shadow",
    category: "Evasion",
    type: "Keyword Ability",
    reminder:
      "This creature can block or be blocked only by creatures with shadow.",
    description:
      "Shadow creatures exist in a separate plane of existence. They can only interact with other shadow creatures in combat — they can't block non-shadow creatures and can't be blocked by them. Almost exclusively a Tempest block mechanic.",
    tip: "If your opponent has no shadow creatures, yours walks through unblocked every time.",
  },

  // ── COMBAT BONUSES ────────────────────────────────────────────────────────
  {
    name: "First Strike",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder: "This creature deals combat damage before creatures without first strike.",
    description:
      "In a normal fight, both creatures deal damage at the same time. First strike breaks that rule — the first-strike creature deals its damage first. If that damage is enough to destroy the blocker, the blocker never gets to deal its damage back. Very powerful when blocking a weaker creature.",
    tip: "A 2/2 first striker can defeat a 4/4 creature if the 4/4 only has 2 or fewer toughness.",
  },
  {
    name: "Double Strike",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder:
      "This creature deals both first strike and regular combat damage.",
    description:
      "Double strike combines first strike and normal combat damage. The creature deals its power in damage in the first-strike step, then again in the normal combat damage step. This means a 2/2 with double strike effectively deals 4 damage in combat.",
    tip: "Double strike is extremely powerful — it can kill two blockers in a single attack or deal double damage to your opponent.",
  },
  {
    name: "Trample",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder:
      "This creature can deal excess combat damage to the player or planeswalker it's attacking.",
    description:
      "When a trampling creature attacks and is blocked, it only needs to assign lethal damage to the blocker(s). Any leftover damage crashes through to the defending player or planeswalker. Without trample, blocking even a tiny 1/1 absorbs all the damage from a 10/10.",
    tip: "Trample turns your giant creatures into threats that can't simply be chump-blocked with a 1/1.",
  },
  {
    name: "Deathtouch",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder: "Any amount of damage this creature deals is enough to destroy the creature it damages.",
    description:
      "Normally, a creature must deal damage equal to or greater than another creature's toughness to destroy it. With deathtouch, even 1 damage from this creature is lethal. A 1/1 with deathtouch can trade with a 10/10 in combat — the 10/10 takes 1 damage and dies instantly.",
    tip: "Deathtouch + trample is a deadly combo: assign just 1 damage to each blocker (lethal with deathtouch), and all remaining damage tramples through.",
  },
  {
    name: "Lifelink",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder:
      "Damage dealt by this creature also causes you to gain that much life.",
    description:
      "Whenever a creature with lifelink deals damage — to a player, a creature, or a planeswalker — you gain that much life. It works in combat, from effects, and from abilities. A 3/3 with lifelink that hits the opponent gains you 3 life.",
    tip: "Lifelink can swing a close race in your favor. A 5/5 lifelinker swinging every turn quickly puts you out of range of aggressive decks.",
  },
  {
    name: "Vigilance",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder: "Attacking doesn't cause this creature to tap.",
    description:
      "Normally when a creature attacks, it taps (turns sideways). Tapped creatures can't block. Vigilance means the creature stays untapped even while attacking, so it can attack AND be available to block on your opponent's next turn.",
    tip: "Vigilance is excellent on large defensive creatures — they pressure your opponent on offense and still protect you on defense.",
  },
  {
    name: "Haste",
    category: "Combat Bonuses",
    type: "Keyword Ability",
    reminder:
      "This creature can attack and use activated abilities with [T] as soon as it comes under your control.",
    description:
      "Normally, a creature you play must wait a full turn before attacking or using tap abilities — this is called 'summoning sickness.' Haste removes that restriction. A creature with haste can attack the very turn it enters the battlefield.",
    tip: "Haste is great for surprise plays. Your opponent may leave themselves open to attack thinking your new creature needs a turn to 'wake up.'",
  },

  // ── PROTECTION ────────────────────────────────────────────────────────────
  {
    name: "Hexproof",
    category: "Protection",
    type: "Keyword Ability",
    reminder:
      "This permanent can't be the target of spells or abilities your opponents control.",
    description:
      "Your opponents can't aim spells or abilities at a hexproof creature (or player). They can't target it with removal like 'Destroy target creature' or enchant it with an Aura they control. However, board-wide effects that don't target (like 'Destroy all creatures') still affect it.",
    tip: "Hexproof doesn't protect against non-targeted effects. 'All creatures get -1/-1' hits hexproof creatures just fine.",
  },
  {
    name: "Shroud",
    category: "Protection",
    type: "Keyword Ability",
    reminder:
      "This permanent can't be the target of spells or abilities.",
    description:
      "Like hexproof, but stricter — shroud prevents everyone (including you!) from targeting the permanent. You can't buff your own shroud creature with Auras or targeted pump spells. Shroud has mostly been replaced by hexproof in modern sets.",
    tip: "Be careful — shroud stops your own targeting too, unlike hexproof which only stops opponents.",
  },
  {
    name: "Indestructible",
    category: "Protection",
    type: "Keyword Ability",
    reminder:
      "This permanent can't be destroyed by damage or by effects that say 'destroy.'",
    description:
      "Indestructible permanents can't be destroyed. Effects that say 'destroy target creature' fail, and even lethal damage doesn't kill them (damage is marked but the creature doesn't die from it). However, indestructible creatures CAN be exiled, returned to hand, or have their toughness reduced to 0 — those bypass indestructible.",
    tip: "To deal with an indestructible creature, use exile effects, -X/-X effects to reduce toughness to 0, or bounce effects.",
  },
  {
    name: "Protection",
    category: "Protection",
    type: "Keyword Ability",
    reminder:
      "Protection from [quality]: Can't be Damaged, Enchanted/Equipped, Blocked, or Targeted by anything of that quality (DEBT).",
    description:
      "Protection is remembered with the acronym DEBT — the protected creature can't be Damaged by, Enchanted/Equipped by, Blocked by, or Targeted by anything matching the protected quality. 'Protection from red' means red spells and red creatures can't damage it, target it, block it, or attach to it.",
    tip: "An easy way to remember: DEBT. A white knight with protection from black is nearly untouchable by black decks.",
  },
  {
    name: "Ward",
    category: "Protection",
    type: "Keyword Ability",
    reminder:
      "Whenever this permanent becomes the target of a spell or ability an opponent controls, counter it unless that player pays [cost].",
    description:
      "Ward punishes opponents for targeting your permanent. When they aim a spell or ability at your creature, they must pay an extra cost — often mana — or the spell is countered. Ward {2} means they must pay 2 more mana or lose their spell.",
    tip: "Ward is weaker than hexproof — opponents can still target if they pay the cost. But it slows them down and often wastes a card.",
  },

  // ── SPEED & TIMING ────────────────────────────────────────────────────────
  {
    name: "Flash",
    category: "Speed & Timing",
    type: "Keyword Ability",
    reminder: "You may cast this spell any time you could cast an instant.",
    description:
      "Flash lets you play a permanent at instant speed — including during your opponent's turn, in response to their spells, or at the end of their turn. Creatures with flash are called 'flash creatures' and are great for surprising opponents and holding up mana for interaction.",
    tip: "Casting a flash creature at the end of your opponent's turn is often better than playing it on your own turn — they don't get a full turn to react to it.",
  },

  // ── ACTIVATED/TRIGGERED ABILITIES ─────────────────────────────────────────
  {
    name: "Tap (Symbol)",
    category: "Activated Abilities",
    type: "Keyword Symbol",
    reminder: "[T]: Tap this permanent as part of its activation cost.",
    description:
      "The tap symbol (a sideways arrow) appears in activated ability costs. To use the ability, you tap the permanent (turn it sideways). Tapped permanents can't attack or block, and can't be tapped again until untapped. Most lands tap for mana using this symbol.",
    tip: "You can't activate a tap ability the same turn a creature enters the battlefield — it has summoning sickness (unless it has haste).",
  },
  {
    name: "Cycling",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder: "Cycling [cost]: Discard this card; draw a card.",
    description:
      "If you have a cycling card in hand that you don't want right now, you can pay its cycling cost, discard it, and draw a new card. It replaces itself and keeps your hand fresh. Some cycling cards also trigger bonus effects when cycled.",
    tip: "Cycling cards are never dead draws — at worst, they replace themselves. They're very useful in decks that need specific cards.",
  },
  {
    name: "Kicker",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Kicker [cost]: You may pay an optional extra cost when casting this spell for a bonus effect.",
    description:
      "When you cast a spell with kicker, you can choose to pay an additional cost on top of the regular cost. Doing so gives you an enhanced version of the effect. Kicker gives spells flexibility — you play them normally early game and kick them for full value later when you have more mana.",
    tip: "Kicked spells are not new spells — your opponent can still respond to the original cast.",
  },
  {
    name: "Flashback",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Flashback [cost]: You may cast this card from your graveyard for its flashback cost. Exile it afterward.",
    description:
      "A spell with flashback can be cast a second time from your graveyard by paying the flashback cost instead of its normal cost. After you flashback a card, it's exiled (removed from the game permanently). This is essentially a 'do it twice' card.",
    tip: "Flashback makes cards more resilient to disruption — even if your spell is countered the first time, you can try again from the graveyard.",
  },
  {
    name: "Madness",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Madness [cost]: If you discard this card, you may cast it for its madness cost instead of putting it into your graveyard.",
    description:
      "If you're forced to discard a card with madness, you can instead pay its madness cost to cast it right away. The card goes to exile temporarily while you cast it, then to the graveyard normally afterward.",
    tip: "Madness pairs well with cards that make you discard — what would be a downside becomes an advantage.",
  },
  {
    name: "Escape",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Escape [cost], Exile [N] other cards from your graveyard: You may cast this card from your graveyard.",
    description:
      "Escape lets you replay a card from your graveyard by paying an alternate cost and exiling several other cards from your graveyard as additional payment. Great in graveyard-focused strategies.",
    tip: "Escape costs exile other graveyard cards, so be careful not to exile cards you need for other abilities.",
  },
  {
    name: "Foretell",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Foretell {2}: During your turn, you may pay {2} and exile this card from your hand face down.",
    description:
      "Foretell is a two-step process: first, pay 2 mana to hide the card in exile face-down. On a future turn, you can cast it from exile for its reduced foretell cost. It lets you 'bank' cards and cast them cheaper later.",
    tip: "Foretelling early lets you split the cost across two turns. Your opponent also doesn't know what you foretold until you cast it.",
  },
  {
    name: "Suspend",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Suspend [N] — [cost]: Exile this card with N time counters. At the start of each of your upkeeps, remove one time counter. When the last counter is removed, cast it for free.",
    description:
      "Suspend lets you cast a powerful spell cheaply now by 'suspending' it in time — it enters exile with several time counters on it. Each of your upkeeps, one counter is removed. When the last counter is removed, you cast the spell for free. A slow burn that's worth it.",
    tip: "The card is exiled face up, so your opponent knows exactly what's coming and when. Plan around that.",
  },
  {
    name: "Morph",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "You may cast this card face down as a 2/2 creature for {3}. Turn it face up at any time for its morph cost.",
    description:
      "Morph lets you play a creature as a mysterious face-down 2/2 for just 3 mana, hiding its true identity. At any time, you can pay the morph cost to flip it face up and reveal its actual power, toughness, and abilities. Great for bluffing and surprises.",
    tip: "Face-down morph creatures all look identical to your opponent — this creates powerful mind games and bluffing opportunities.",
  },
  {
    name: "Convoke",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Convoke: Your creatures can help cast this spell. Each creature you tap while casting this spell pays for {1} or one mana of that creature's color.",
    description:
      "Convoke lets you tap your own creatures as if they were mana to help pay for a spell. Each tapped creature reduces the cost by 1 generic mana (or one mana of its color). Lets you play big spells much earlier if you have creatures on board.",
    tip: "Convoke synergizes well with token strategies — lots of cheap tokens help you cast expensive spells early.",
  },
  {
    name: "Delve",
    category: "Activated Abilities",
    type: "Keyword Ability",
    reminder:
      "Delve: Each card you exile from your graveyard while casting this spell pays for {1}.",
    description:
      "Delve lets you exile cards from your graveyard to reduce the casting cost of a spell. Each card exiled pays for 1 generic mana. Can let you cast very powerful spells for almost nothing if your graveyard is full.",
    tip: "Delve has fueled very powerful cards — beware of accidentally exiling cards you need for other abilities.",
  },

  // ── TRIGGERED ABILITIES ───────────────────────────────────────────────────
  {
    name: "Landfall",
    category: "Triggered Abilities",
    type: "Ability Word",
    reminder: "Whenever a land enters the battlefield under your control, [effect].",
    description:
      "Landfall is triggered each time you play or put a land onto the battlefield. Cards with landfall usually get a bonus — like +2/+2 until end of turn, gaining life, or creating a token — each time you do. Playing extra lands in a turn triggers it multiple times.",
    tip: "Fetch lands and extra land effects can trigger landfall multiple times in one turn.",
  },
  {
    name: "Prowess",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.",
    description:
      "Prowess rewards you for casting spells. Each time you cast an instant, sorcery, enchantment, or artifact spell (anything that isn't a creature), all your prowess creatures get +1/+1 until end of turn. This stacks — casting three spells gives +3/+3.",
    tip: "Prowess creatures are powerful in 'spell-heavy' decks that cast many cheap instants and sorceries.",
  },
  {
    name: "Persist",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "When this creature dies, if it had no -1/-1 counters on it, return it to the battlefield with a -1/-1 counter on it.",
    description:
      "When a persist creature dies (goes to the graveyard), it comes back to the battlefield with a -1/-1 counter on it — but only if it didn't already have a -1/-1 counter. This means most persist creatures effectively die twice before staying dead.",
    tip: "Remove the -1/-1 counter to let the creature persist indefinitely. Combos with effects that remove counters.",
  },
  {
    name: "Undying",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "When this creature dies, if it had no +1/+1 counters on it, return it to the battlefield with a +1/+1 counter on it.",
    description:
      "Similar to persist but opposite — undying creatures come back with a +1/+1 counter instead of -1/-1. The returned creature is bigger than before. Again, it only triggers if the creature didn't already have a +1/+1 counter.",
    tip: "Undying returns the creature stronger. Pairing it with effects that remove counters creates infinite death triggers.",
  },
  {
    name: "Scry",
    category: "Triggered Abilities",
    type: "Keyword Action",
    reminder:
      "Scry N: Look at the top N cards of your library, then put any number of them on the bottom and the rest back on top in any order.",
    description:
      "Scry lets you look at the top cards of your deck and decide which ones stay on top (you'll draw them soon) and which go to the bottom (you don't want them now). It's a form of card selection — you don't draw extra cards, but you pick the best ones coming up.",
    tip: "Scry is one of the most reliable forms of card quality in the game. Even scry 1 meaningfully improves your draws.",
  },
  {
    name: "Surveil",
    category: "Triggered Abilities",
    type: "Keyword Action",
    reminder:
      "Surveil N: Look at the top N cards of your library, then put any number of them into your graveyard and the rest back on top in any order.",
    description:
      "Like scry, but instead of only choosing what goes to the bottom, you can send cards to the graveyard. This fills your graveyard intentionally — useful for flashback, escape, delve, and other graveyard strategies.",
    tip: "Surveil is strictly better than scry in graveyard decks. In regular decks, scry is usually better since you keep more options.",
  },
  {
    name: "Proliferate",
    category: "Triggered Abilities",
    type: "Keyword Action",
    reminder:
      "Proliferate: Choose any number of permanents and/or players, then give each another counter of a kind it already has.",
    description:
      "Proliferate lets you add one more of any existing counter type to any permanent or player that already has at least one counter of that type. This doubles down on poison counters, +1/+1 counters, loyalty counters on planeswalkers, and more.",
    tip: "Proliferate works with ANY counter type — poison counters, energy counters, loyalty counters, you name it.",
  },
  {
    name: "Explore",
    category: "Triggered Abilities",
    type: "Keyword Action",
    reminder:
      "Explore: Reveal the top card of your library. If it's a land, put it into your hand. If not, put a +1/+1 counter on the exploring creature, then put the card back or into your graveyard.",
    description:
      "When a creature explores, it looks at the top of your deck. If it's a land you get a free land in hand. If not, the creature gets a +1/+1 counter. Either way you get value.",
    tip: "Explore is almost always good — you either get a land or your creature gets bigger.",
  },
  {
    name: "Enlist",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "Enlist: As this creature attacks, you may tap a nonattacking creature you control that has no summoning sickness. If you do, add its power to this creature's until end of turn.",
    description:
      "When your enlisting creature attacks, you can tap another creature (that isn't attacking and doesn't have summoning sickness) to boost the attacker's power by that creature's power until end of turn.",
    tip: "Enlist lets you convert a defender's power into offensive damage without risking the defender in combat.",
  },
  {
    name: "Training",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "Whenever this creature attacks with another creature that has greater power, put a +1/+1 counter on this creature.",
    description:
      "Training triggers whenever you attack with this creature alongside a stronger ally. The creature with training grows — it 'learns' from the bigger creature beside it. A great way to gradually strengthen weaker creatures.",
    tip: "Training only triggers once per attack phase, not once per stronger creature you attack with.",
  },
  {
    name: "Raid",
    category: "Triggered Abilities",
    type: "Ability Word",
    reminder: "Raid — [effect if you attacked with a creature this turn].",
    description:
      "Raid is an ability word that marks a bonus that applies if you attacked with at least one creature during your turn. Raid cards usually get a bonus when you play them after attacking.",
    tip: "Raid rewards aggression. Always try to attack before playing your raid cards.",
  },
  {
    name: "Spectacle",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "Spectacle [cost]: You may cast this spell for its spectacle cost instead if an opponent lost life this turn.",
    description:
      "If an opponent lost life this turn (from your creatures, spells, or anything else), you can cast a spectacle spell at its reduced spectacle cost. Great in aggressive decks that are always dealing damage.",
    tip: "Even 1 damage from a poke ability can enable spectacle for that entire turn.",
  },
  {
    name: "Dredge",
    category: "Triggered Abilities",
    type: "Keyword Ability",
    reminder:
      "Dredge N: If you would draw a card, you may instead mill N cards and return this card from your graveyard to your hand.",
    description:
      "Instead of drawing your normal card for the turn, you can 'dredge' — put N cards from your library into your graveyard and return the dredge card from your graveyard to your hand. You effectively redraw the same card while filling your graveyard.",
    tip: "Dredge is extremely powerful in graveyard strategies but also milling yourself is a real cost — don't run out of cards.",
  },

  // ── CREATURE TYPES & ROLES ────────────────────────────────────────────────
  {
    name: "Defender",
    category: "Creature Roles",
    type: "Keyword Ability",
    reminder: "This creature can't attack.",
    description:
      "Creatures with defender are purely defensive — they can never be declared as attackers. They can still block normally and use other abilities. Walls almost always have defender. Some have high toughness to form an almost impenetrable barrier.",
    tip: "Defenders can still deal damage if they have abilities that deal damage, just not through attacking.",
  },
  {
    name: "Partner",
    category: "Creature Roles",
    type: "Keyword Ability",
    reminder:
      "Partner: You can have two commanders in Commander format if both have partner.",
    description:
      "In the Commander format, you normally choose one legendary creature as your commander. Partner lets you pair two partner-capable legendary creatures together, giving you a two-commander team. This is a Commander-specific ability.",
    tip: "Having two commanders gives you two color identities combined — more colors means more card options.",
  },
  {
    name: "Infect",
    category: "Creature Roles",
    type: "Keyword Ability",
    reminder:
      "This creature deals damage to creatures in the form of -1/-1 counters and to players in the form of poison counters.",
    description:
      "Infect changes how damage works. Against creatures, infect damage becomes -1/-1 counters instead of damage. Against players, infect deals poison counters instead of life loss. A player with 10 or more poison counters loses the game, regardless of their life total.",
    tip: "A player's starting life is 20, but they only need 10 poison counters to lose. Infect decks can win very quickly.",
  },
  {
    name: "Wither",
    category: "Creature Roles",
    type: "Keyword Ability",
    reminder:
      "This creature deals damage to creatures in the form of -1/-1 counters.",
    description:
      "Like infect, but only applies to creatures — wither turns combat damage into -1/-1 counters. Unlike infect, wither still deals normal damage to players. A creature weakened by wither can die if its toughness reaches 0.",
    tip: "Wither permanently weakens creatures — the -1/-1 counters don't go away when combat ends.",
  },
  {
    name: "Flanking",
    category: "Creature Roles",
    type: "Keyword Ability",
    reminder:
      "Whenever a creature without flanking blocks this creature, the blocker gets -1/-1 until end of turn.",
    description:
      "Flanking is an older ability. When a creature without flanking blocks a flanking creature, the blocker gets -1/-1 until end of turn. This weakens or kills many smaller blockers. Mostly seen in Mirage-era sets.",
    tip: "Older ability — mostly on sets from 1996–1997. Multiple flanking creatures can stack the penalty.",
  },

  // ── ALTERNATIVE COSTS & SPECIAL CASTING ──────────────────────────────────
  {
    name: "Overload",
    category: "Alternative Costs",
    type: "Keyword Ability",
    reminder:
      "Overload [cost]: If you pay the overload cost, change 'target' to 'each' in the spell's text.",
    description:
      "Overload turns a targeted spell into a spell that hits everything. Instead of hitting one target, you pay the larger overload cost and the spell affects all valid targets. A 'bounce target creature' spell becomes 'bounce all creatures' when overloaded.",
    tip: "Overloading at the right moment can be game-changing, but it costs significantly more mana.",
  },
  {
    name: "Bestow",
    category: "Alternative Costs",
    type: "Keyword Ability",
    reminder:
      "Bestow [cost]: You may cast this card as an Aura for its bestow cost. It enchants a creature. If the enchanted creature leaves, this becomes a creature.",
    description:
      "Bestow lets you cast a creature as an Aura enchantment on one of your creatures instead. It pumps the creature's stats and gives it the bestowed creature's abilities. If the enchanted creature leaves, the bestow card 'falls off' and becomes a creature on its own — you don't lose both cards.",
    tip: "Bestow protects you from 2-for-1 trades — even if your creature gets removed, the bestow card sticks around as its own creature.",
  },
  {
    name: "Emerge",
    category: "Alternative Costs",
    type: "Keyword Ability",
    reminder:
      "Emerge [cost]: You may cast this spell by sacrificing a creature and paying the emerge cost minus that creature's mana value.",
    description:
      "Emerge is an alternative casting cost that lets you sacrifice a creature to reduce the cost of a large spell. The creature's mana value is subtracted from the emerge cost. Great for getting big creatures into play early.",
    tip: "If you sacrifice a creature that has already gotten value (from an enters-the-battlefield trigger), you're essentially trading an existing creature for a bigger one at a discount.",
  },
  {
    name: "Storm",
    category: "Alternative Costs",
    type: "Keyword Ability",
    reminder:
      "Storm: When you cast this spell, copy it for each spell cast before it this turn.",
    description:
      "Storm is one of Magic's most explosive mechanics. When a storm spell is cast, it creates a copy of itself for every single spell cast earlier that turn. Cast 5 spells before a storm spell and you get 5 more copies — all for free.",
    tip: "Storm is so powerful that most storm cards are banned or restricted in competitive formats.",
  },
  {
    name: "Replicate",
    category: "Alternative Costs",
    type: "Keyword Ability",
    reminder:
      "Replicate [cost]: When you cast this spell, you may pay its replicate cost any number of times. Each payment creates a copy.",
    description:
      "Replicate lets you pay an extra cost multiple times when casting a spell. Each time you pay the replicate cost, you get an additional copy of the spell. Unlike storm, you control how many copies you make.",
    tip: "Replicate lets you scale your spell with available mana — flexible and powerful.",
  },

  // ── TOKENS & COUNTERS ──────────────────────────────────────────────────────
  {
    name: "Counters (General)",
    category: "Tokens & Counters",
    type: "Game Concept",
    reminder:
      "+1/+1 counters add 1 to power and toughness. -1/-1 counters reduce both. Loyalty counters track planeswalker loyalty.",
    description:
      "Counters are markers placed on permanents or players that track various game states. +1/+1 counters make creatures stronger permanently. -1/-1 counters weaken them. Loyalty counters on planeswalkers track their current loyalty level. Many abilities use specific named counters (time, charge, quest, etc.).",
    tip: "+1/+1 and -1/-1 counters cancel each other out — one of each on the same creature means both are immediately removed.",
  },
  {
    name: "Token",
    category: "Tokens & Counters",
    type: "Game Concept",
    reminder:
      "Tokens are creature (or other permanent) representations created by spells and abilities. They're not cards.",
    description:
      "Tokens are permanents (usually creatures) that are created by spells or abilities. They exist on the battlefield but aren't cards — if they leave the battlefield for any reason (die, get exiled, return to hand), they simply disappear. Common tokens: 1/1 Soldiers, 2/2 Zombies, 1/1 Birds with flying.",
    tip: "Tokens don't go to the graveyard the normal way — they cease to exist when they leave the battlefield (though 'dies' triggers still work).",
  },
  {
    name: "Treasure Token",
    category: "Tokens & Counters",
    type: "Game Concept",
    reminder:
      "Treasure: An artifact token with '{T}, Sacrifice this: Add one mana of any color.'",
    description:
      "Treasure tokens are special artifact tokens that can be tapped and sacrificed to add one mana of any color. They're essentially temporary mana rocks. Very useful for ramping into big spells or fixing your mana in multicolor decks.",
    tip: "Save treasures for when you need mana of a specific color, or use them when you're about to be unable to use them anyway.",
  },
  {
    name: "Food Token",
    category: "Tokens & Counters",
    type: "Game Concept",
    reminder:
      "Food: An artifact token with '{2}, {T}, Sacrifice this: You gain 3 life.'",
    description:
      "Food tokens are artifact tokens that cost 2 mana to activate, sacrificing them to gain 3 life. They're usually generated by creature abilities and represent snacks in the Eldraine setting. Some cards care specifically about food tokens.",
    tip: "Food is primarily a lifegain tool, but it's also an artifact you can sacrifice for other effects.",
  },
  {
    name: "Clue Token",
    category: "Tokens & Counters",
    type: "Game Concept",
    reminder:
      "Clue: An artifact token with '{2}, Sacrifice this: Draw a card.'",
    description:
      "Clue tokens are artifact tokens that can be sacrificed for 2 mana to draw a card. They represent investigation in Innistrad's mystery-themed sets. Very powerful as a source of additional card draw.",
    tip: "Clues are flexible — hold them and cash them in when you need cards most.",
  },

  // ── MECHANICS ─────────────────────────────────────────────────────────────
  {
    name: "Regenerate",
    category: "Mechanics",
    type: "Keyword Ability",
    reminder:
      "Regenerate [cost]: The next time this creature would be destroyed this turn, instead tap it, remove all damage from it, and remove it from combat.",
    description:
      "Regenerate is an older ability that lets a creature survive destruction once. When you pay the regeneration cost, you create a 'shield' — the next time the creature would die from damage or a destroy effect, instead it taps, damage is removed, and it's taken out of combat. Note: indestructible has largely replaced regenerate in modern sets.",
    tip: "Regeneration doesn't work against exile effects — if something says 'exile target creature,' regenerate can't save it.",
  },
  {
    name: "Equip",
    category: "Mechanics",
    type: "Keyword Ability",
    reminder:
      "Equip [cost]: Attach this equipment to target creature you control. Activate only as a sorcery.",
    description:
      "Equipment is a subtype of artifact that attaches to creatures to make them stronger. You pay the equip cost to move the equipment to a creature you control. You can reattach equipment to different creatures throughout the game. If the equipped creature dies, the equipment stays on the battlefield.",
    tip: "Unlike Auras (enchantments), equipment stays when the equipped creature dies — it just falls off and sits unattached.",
  },
  {
    name: "Enchant",
    category: "Mechanics",
    type: "Keyword Ability",
    reminder:
      "Enchant [permanent type]: This Aura can only be attached to that type of permanent.",
    description:
      "Aura enchantments have 'Enchant' to specify what they can be attached to. 'Enchant creature' means it goes on a creature, 'Enchant land' on a land, etc. When you cast an Aura, you target the permanent it'll enchant. If the enchanted permanent leaves the battlefield, the Aura goes to the graveyard.",
    tip: "Auras are risky — if your opponent removes the creature, you lose the Aura too (a 2-for-1 in their favor). Bestow avoids this problem.",
  },
  {
    name: "Crew",
    category: "Mechanics",
    type: "Keyword Ability",
    reminder:
      "Crew N: Tap any number of creatures you control with total power N or greater: This Vehicle becomes an artifact creature until end of turn.",
    description:
      "Vehicles are artifact cards that sit inert until crewed. By tapping creatures with total power equal to or greater than the crew number, the Vehicle becomes a creature for the turn. Vehicles are usually very powerful for their cost, balanced by needing creatures to operate them.",
    tip: "Even a tapped-out creature can crew a Vehicle on your turn — the crew ability doesn't need creatures to be untapped before being used… wait, actually the crew ability does tap the creatures. Crew uses tap as part of the cost.",
  },
  {
    name: "Saga",
    category: "Mechanics",
    type: "Card Type",
    reminder:
      "Sagas enter with a lore counter; add another at the start of your draw step. Each chapter triggers when the matching lore counter number is reached. Sacrifice after the final chapter.",
    description:
      "Sagas are enchantments that tell a story over multiple turns. When a Saga enters, it gets a lore counter (I). Each of your draw steps (before drawing), you add another lore counter, triggering that chapter's effect. When you hit the final chapter, the Saga is sacrificed after the effect.",
    tip: "Sagas give you multiple effects over time but are vulnerable to being destroyed before completing their story.",
  },
  {
    name: "Transform",
    category: "Mechanics",
    type: "Keyword Action",
    reminder:
      "Transform: Turn this double-faced card over to its other face.",
    description:
      "Transform flips a double-faced card to its other side. The front face usually has a condition that causes it to transform — like 'When you cast your third spell, transform this.' The back face is often a completely different card type or a much stronger version.",
    tip: "The most famous transform card is Delver of Secrets — a 1/1 insect that transforms into a 3/2 Insectile Aberration with flying.",
  },
  {
    name: "Mill",
    category: "Mechanics",
    type: "Keyword Action",
    reminder:
      "Mill N: Put the top N cards of a library into that player's graveyard.",
    description:
      "Milling means sending cards from the top of a player's library directly to their graveyard. A player who needs to draw but has no cards in their library loses the game — so milling enough can win the game. Mill is also used to fuel graveyard strategies.",
    tip: "Milling yourself can be good for graveyard decks. Milling opponents can win games if their deck runs out of cards.",
  },
  {
    name: "Goad",
    category: "Mechanics",
    type: "Keyword Action",
    reminder:
      "Goad: Until your next turn, the goaded creature attacks each combat if able and attacks a player other than you if able.",
    description:
      "Goading a creature forces it to attack on its controller's next turn (if able) and to attack someone other than you. It's a political tool perfect for Commander — you turn your opponent's strongest creature against their other opponents.",
    tip: "Goad is especially powerful in multiplayer formats like Commander where you can redirect threats.",
  },
  {
    name: "Cascade",
    category: "Mechanics",
    type: "Keyword Ability",
    reminder:
      "Cascade: When you cast this spell, exile cards from the top of your library until you exile a nonland card with lesser mana value. You may cast it without paying its cost. Put the exiled cards on the bottom in a random order.",
    description:
      "Cascade gives you a free bonus spell every time you cast the cascade card. You flip through your deck until you find a spell with lower mana value than the cascade card, then cast it for free. Very powerful value engine that can chain into multiple spells.",
    tip: "In a deck built around it, cascade is extremely powerful — pair high-cost cascade cards with specific lower-cost spells you want to hit.",
  },

  // ── KEYWORD ACTIONS ───────────────────────────────────────────────────────
  {
    name: "Exile",
    category: "Keyword Actions",
    type: "Keyword Action",
    reminder:
      "Exile: Move a card to the exile zone. Exiled cards are 'removed from the game' and are much harder to interact with than cards in the graveyard.",
    description:
      "Exile sends a card out of the game to the exile zone. Unlike the graveyard, most cards can't interact with exiled cards. Exile is the most permanent form of removal — indestructible creatures, regenerating creatures, and undying/persist effects are all defeated by exile.",
    tip: "If you need to permanently deal with a dangerous creature, exile effects are your best bet.",
  },
  {
    name: "Sacrifice",
    category: "Keyword Actions",
    type: "Keyword Action",
    reminder:
      "Sacrifice: Put a permanent you control into your graveyard as a cost or effect.",
    description:
      "Sacrificing a permanent moves it from the battlefield to its owner's graveyard. This can be a cost ('Sacrifice a creature: Draw a card') or an effect ('Sacrifice all creatures'). Sacrificed permanents can't be 'saved' by regeneration, indestructible, etc. — sacrifice bypasses those protections.",
    tip: "If something is about to be exiled or stolen, sacrificing it first at least puts it in your graveyard where you might be able to use it later.",
  },
  {
    name: "Counter (a spell)",
    category: "Keyword Actions",
    type: "Keyword Action",
    reminder:
      "Counter: Put a spell from the stack into its owner's graveyard without it resolving.",
    description:
      "To counter a spell means to stop it from resolving. The spell goes from the stack to the graveyard without its effect happening. Counterspells are instants that counter other spells. Countering is blue's primary form of interaction.",
    tip: "A countered spell is not 'destroyed' — it goes to the graveyard, so cards that care about dying don't trigger.",
  },
  {
    name: "Fight",
    category: "Keyword Actions",
    type: "Keyword Action",
    reminder:
      "Fight: Two target creatures each deal damage equal to their power to each other.",
    description:
      "When two creatures fight, they each deal damage equal to their power to each other simultaneously. It's like mini-combat without attacking or blocking. Green uses fight effects as its main form of creature removal.",
    tip: "Fight is great at removing small creatures or weakened big ones — use it strategically to 'eat' problem creatures.",
  },
];
