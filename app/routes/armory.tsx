import type { Route } from "./+types/armory";
import ArmoryBackground from "~/components/player-armory-background";
import { ClassBackground } from "~/components/player-armory-background";
import { NameColor } from "~/components/class";
import { getGemIconById } from "~/components/item";
import {
  getQualityTextColor,
  itemBorderColor,
  emptySlotIcon,
} from "~/components/constants";
import { useChatContext } from "~/components/chat";
import { useEffect } from "react";
import { ArmoryFaction } from "~/components/race";
import { Professions, SecondarySkills } from "~/components/skills";
import {
  GeneralStats,
  StatRow,
  StatSection,
  sanitizeStat,
} from "~/components/stats";
import TalentTree from "~/components/talents";
import type { TalentTab, Glyph } from "~/components/talents";
import { ArenaStats, type ArenaBracket } from "~/components/arena";
import { ItemIcon } from "~/components/equipment";

type SlotData = Route.ComponentProps["loaderData"]["equipped_items"][number];
type SetSpell = {
  spell_id: number;
  threshold: number;
  description: string;
  active: boolean;
};
type SetPiece = { item_id: number; name: string; equipped: boolean };
type ItemSetInfo = {
  id: number;
  name: string;
  equipped_count: number;
  pieces: SetPiece[];
  spells: SetSpell[];
};
type Enchantment = {
  index: number;
  id: number;
  name: string;
  meta_gem_conditions?: string[];
};
type EquippedItem = {
  item_guid: number;
  item_entry: number;
  owner: number;
  enchantments: Enchantment[];
  slot: number;
  char_guid: number;
  item_name: string;
  overall_quality_id: number;
  flags1: number;
  item_level: number;
  inventory_type: number;
  resistances1: number;
  min_damage1: number;
  max_damage1: number;
  weapon_speed: number;
  stat_modifier_bonus_stat1: number;
  stat_modifier_bonus_stat2: number;
  stat_modifier_bonus_stat3: number;
  stat_modifier_bonus_stat4: number;
  stat_modifier_bonus_stat5: number;
  stat_modifier_bonus_stat6: number;
  stat_modifier_bonus_amount1: number;
  stat_modifier_bonus_amount2: number;
  stat_modifier_bonus_amount3: number;
  stat_modifier_bonus_amount4: number;
  stat_modifier_bonus_amount5: number;
  stat_modifier_bonus_amount6: number;
  max_durability: number;
  required_level: number;
  socket_match_enchantment_id: number;
  allowable_class: number;
  item_set: number;
  socket_type1: number;
  socket_type2: number;
  socket_type3: number;
  gem_properties: number;
  class_id: number;
  sub_class_id: number;
  icon_file_data_id: number;
  icon_name: string;
  transmog_appearance_id: number | null;
  transmog_item_id: number | null;
  transmog_item_name: string | null;
  description: string | null;
  trigger_type: number | null;
  allowed_classes: string | null;
};

export async function loader({ params, request }: Route.LoaderArgs) {
  const response = await fetch(
    `http://127.0.0.1:8000/armory/${params.characterId}`,
  );

  if (!response.ok) throw new Error("Character not found");
  const data = await response.json();

  return data;
}
function ArmorSlot(props: {
  slot: SlotData | undefined;
  slotNumber: number;
  side?: "left" | "right";
  isCenter?: boolean;
  item_set_data: Record<number, ItemSetInfo>;
}) {
  const iconToDisplay = props.slot
    ? props.slot.icon_name
    : emptySlotIcon(props.slotNumber);

  const itemName = props.slot ? props.slot.item_name : `Empty slot`;
  const isLeft = props.side === "left";

  const baseSocketColors = [
    props.slot?.socket_type1,
    props.slot?.socket_type2,
    props.slot?.socket_type3,
  ].filter(Boolean) as number[];

  const SOCKET_ENCHANT_IDS = [3717, 3723, 3729];

  if (props.isCenter) {
    return (
      <div
        style={{
          width: "3.25rem",
          height: "3.75rem",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            backgroundImage: `url(/app/assets/icons/${iconToDisplay}.png)`,
            backgroundSize: "107%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "100%",
          }}
          className={
            props.slot
              ? `border-1 ${itemBorderColor(
                  props.slot.overall_quality_id,
                )} rounded-md`
              : ""
          }
        />
      </div>
    );
  }

  if (!props.slot) {
    return (
      <div
        className={`flex items-center ${
          isLeft ? "flex-row" : "flex-row-reverse"
        }`}
        style={{
          background: isLeft
            ? "linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.01))"
            : "linear-gradient(to right, rgba(0,0,0,0.01), rgba(0,0,0,0.85))",
          minWidth: "19rem",
          height: "3.75rem",
          fontSize: "0.781rem",
          padding: "0.25rem 0.25rem",
          boxSizing: "border-box",
          gap: "0.3rem",
        }}
      >
        <div className="w-13 h-13 flex-shrink-0">
          <div
            style={{
              backgroundImage: `url(/app/assets/icons/${iconToDisplay}.png)`,
              backgroundSize: "107%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>
    );
  }

  const enchantments: Record<number, Enchantment> = {};
  props.slot.enchantments.forEach((i: Enchantment) => {
    enchantments[i.index] = i;
  });

  const hasSocketEnchant = Object.values(enchantments).some(
    //handling Blacksmithing, Eternal belt buckle socket enchants
    (e) => e && SOCKET_ENCHANT_IDS.includes(e.id),
  );

  const socketColors = hasSocketEnchant
    ? [...baseSocketColors, 14]
    : baseSocketColors;

  const hasEnchant = Boolean(enchantments[0]);
  const onlyEnchant =
    hasEnchant &&
    Object.keys(enchantments).length === 1 &&
    enchantments[0]?.index === 0;
  const hasAnySocket = socketColors.some(Boolean);
  const shouldAddSpacer = hasEnchant || hasAnySocket;

  const heroicOrSeason =
    props.slot.flags?.find(
      (f: string) => f.startsWith("Season") || f === "Heroic",
    ) ?? null;

  const uniqueFlags =
    props.slot.flags?.filter(
      (f: string) => f === "Unique" || f.startsWith("Unique-Equipped"),
    ) ?? [];

  return (
    <div
      style={{
        display: "flex",
        gap: "0.3rem",
        height: "3.75rem",
        flexDirection: isLeft ? "row" : "row-reverse",
        minWidth: "19rem",
        fontSize: "0.781rem",
        padding: "0.25rem 0.25rem",
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: isLeft ? "-7px -50px -7px -7px" : "-7px -7px -7px -50px",
          background: isLeft
            ? "radial-gradient(ellipse 95% 90% at 25% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.45) 40%, transparent 75%)"
            : "radial-gradient(ellipse 95% 90% at 75% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.45) 40%, transparent 75%)",
          borderRadius: isLeft
            ? "35% 65% 60% 40% / 50% 35% 65% 50%"
            : "65% 35% 40% 60% / 50% 65% 35% 50%",
          filter: "blur(20px)",
          zIndex: 6,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isLeft
            ? "linear-gradient(to right, rgba(0,0,0,0.85), rgba(0,0,0,0.01))"
            : "linear-gradient(to left, rgba(0,0,0,0.85), rgba(0,0,0,0.01))",
          zIndex: 7,
          pointerEvents: "none",
        }}
      />
      <ItemIcon
        slot={props.slot}
        slotNumber={props.slotNumber}
        item_set_data={props.item_set_data}
        side={props.side}
      />

      <div
        style={{
          flexDirection: "column",
          display: "flex",
          justifyContent: "space-between",
          alignItems: isLeft ? "flex-start" : "flex-end",
          marginTop: "-0.2rem",
          position: "relative",
          zIndex: 11,
        }}
      >
        <span
          className={`${getQualityTextColor(
            props.slot.overall_quality_id,
          )} whitespace-nowrap [text-shadow:0_0_4px_black]`}
        >
          {itemName}
        </span>
        <span>
          {enchantments[0] ? (
            <div className="text-wow-uncommon whitespace-nowrap [text-shadow:0_0_4px_black]">
              {enchantments[0].name}
            </div>
          ) : null}
        </span>
        <div
          style={{
            display: "flex",
            flexDirection: isLeft ? "row" : "row-reverse",
            alignItems: "center",
            marginTop: "auto",
          }}
        >
          <span
            className="text-gray-300 whitespace-nowrap [text-shadow:0_0_4px_black]"
            style={{
              marginRight: isLeft ? "0.15rem" : "0",
              marginLeft: isLeft ? "0" : "0.15rem",
            }}
          >
            {props.slot.item_level}
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              marginBottom: "0.12rem",
            }}
          >
            {[2, 3, 4].map((i, idx) =>
              socketColors[idx] ? (
                <div
                  key={i}
                  style={{
                    marginLeft: isLeft ? "0.15rem" : "0",
                    marginRight: isLeft ? "0" : "0.15rem",
                  }}
                >
                  {getGemIconById(enchantments[i]?.id, socketColors[idx])}
                </div>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Armory(props: Route.ComponentProps) {
  let {
    equipped_items,
    char_info,
    char_stats,
    item_set_data,
    average_item_level,
    char_skills,
    talent_tabs,
    glyphs,
    arena_stats,
  } = props.loaderData as {
    equipped_items: EquippedItem[];
    char_info: any;
    char_stats: any;
    item_set_data: Record<string, ItemSetInfo>;
    average_item_level: any;
    char_skills: any[];
    talent_tabs: TalentTab[];
    glyphs: Glyph[];
    arena_stats: ArenaBracket[];
  };

  const { setCharacterName } = useChatContext();

  useEffect(() => {
    setCharacterName(char_info.name);
    return () => setCharacterName(undefined);
  }, [char_info.name]);

  const equippedItemsObject: Record<number, EquippedItem> = {};
  equipped_items.forEach((item: EquippedItem) => {
    equippedItemsObject[item.slot] = item;
  });

  let charTitle = char_info.title_name;
  let charName = char_info.name;

  if (charTitle) {
    charName = charTitle.replace("%s", charName);
  }

  return (
    <ClassBackground className={char_info.class_name}>
      <div className="mx-auto w-[1500px] gap-0.5 mt-2 h-[3000px] overflow-hidden bg-transparent">
        <ArmoryBackground raceId={char_info.race}>
          <div className="w-full pt-10 pl-10 pr-10">
            <div className="pb-4 border-b border-b-article-border">
              <ul className="flex gap-4 text-wow-stagger pl-2 pr-10">
                <li>CHARACTER</li>
                <li>TALENTS & GLYPHS</li>
                <li>PLAYER VS PLAYER</li>
                <li>DUNGEONS & RAIDS</li>
                <li>ACHIEVEMENTS</li>
                <li>MOUNTS & COLLECTIONS</li>
              </ul>
            </div>
          </div>
          <div className="w-full max-w-[75rem] pt-2">
            {" "}
            {/*max-w-[60.625rem]*/}
            <div className="pt-2 pb-2">
              <div className="relative w-full">
                <div className="relative w-full grid grid-cols-[1fr_auto] items-center">
                  <div className="text-3xl font-bold flex flex-col gap-1">
                    <a
                      className="hover:text-gray-200"
                      href={`/armory/${char_info.name}`}
                    >
                      {charName}
                    </a>
                  </div>
                  <div className="flex items-center whitespace-nowrap justify-end">
                    <span className="text-2xl font-extrabold">
                      {average_item_level} ilvl
                    </span>
                    <ArmoryFaction raceId={char_info.race} />
                  </div>
                  <div className="font-bold text-lg">
                    <NameColor class={char_info.class_name}>
                      <span className="font-extrabold">{char_info.level}</span>{" "}
                      <span>{char_info.race_name}</span>{" "}
                      <span>{char_info.spec_name}</span>{" "}
                      <span>{char_info.class_name}</span>
                    </NameColor>{" "}
                    <span className="text-wow-gold">
                      {char_info.guild_name}
                    </span>
                  </div>
                  <span className="text-sm text-gray-200 whitespace-nowrap text-right">
                    Average Item Level
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="flex flex-col gap-1">
                <ArmorSlot
                  slot={equippedItemsObject[0]}
                  slotNumber={0}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[1]}
                  slotNumber={1}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[2]}
                  slotNumber={2}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[14]}
                  slotNumber={14}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[4]}
                  slotNumber={4}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[3]}
                  slotNumber={3}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[18]}
                  slotNumber={18}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[8]}
                  slotNumber={8}
                  side="left"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
              </div>
              <div className="flex flex-col gap-1">
                <ArmorSlot
                  slot={equippedItemsObject[9]}
                  slotNumber={9}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[5]}
                  slotNumber={5}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[6]}
                  slotNumber={6}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[7]}
                  slotNumber={7}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[10]}
                  slotNumber={10}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[11]}
                  slotNumber={11}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[12]}
                  slotNumber={12}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
                <ArmorSlot
                  slot={equippedItemsObject[13]}
                  slotNumber={13}
                  side="right"
                  item_set_data={item_set_data ?? {}}
                ></ArmorSlot>
              </div>
            </div>
            <div className="flex gap-1 justify-center pt-16 pb-[1.625rem]">
              <ArmorSlot
                slot={equippedItemsObject[15]}
                slotNumber={15}
                side="right"
                item_set_data={item_set_data ?? {}}
              />
              <ArmorSlot
                slot={equippedItemsObject[16]}
                slotNumber={16}
                isCenter={!equippedItemsObject[16]}
                side="left"
                item_set_data={item_set_data ?? {}}
              />
              <ArmorSlot
                slot={equippedItemsObject[17]}
                slotNumber={17}
                side="left"
                item_set_data={item_set_data ?? {}}
              />
            </div>
          </div>
        </ArmoryBackground>
        <div className="px-10 text-sm text-amber-100">
          <div className="w-full border-t border-t-article-border pt-[1.625rem] text-[0.781rem]">
            <div className="flex gap-6 w-fit mx-auto">
              {/* LEFT: Single big Character Stats box with 2 inner columns */}
              <div className="bg-armory-stat-section rounded-md p-6 flex flex-col gap-6">
                <div className="font-bold text-white text-armory-section-title">
                  Character Stats
                </div>

                <div className="flex gap-8 flex-1">
                  {/* Inner left: Attributes, Melee, Resistances */}
                  <div className="flex flex-col gap-6 flex-1">
                    {/* Row 1: Attributes | Ranged */}
                    <div className="flex gap-8">
                      <div className="flex-1">
                        <StatSection title="Attributes">
                          <StatRow
                            label="Strength"
                            value={char_stats.strength}
                            highlight={char_stats.strength > 1200}
                          />
                          <StatRow
                            label="Agility"
                            value={char_stats.agility}
                            highlight={char_stats.agility > 1200}
                          />
                          <StatRow
                            label="Stamina"
                            value={char_stats.stamina}
                            highlight={char_stats.stamina > 1200}
                          />
                          <StatRow
                            label="Intellect"
                            value={char_stats.intellect}
                            highlight={char_stats.intellect > 1200}
                          />
                          <StatRow
                            label="Spirit"
                            value={char_stats.spirit}
                            highlight={char_stats.spirit > 1200}
                          />
                          <StatRow label="Armor" value={char_stats.armor} />
                        </StatSection>
                      </div>
                      <div className="flex-1">
                        <StatSection title="Ranged">
                          <StatRow
                            label="Damage"
                            value={`${char_stats.ranged_dmg_min ?? 0} – ${
                              char_stats.ranged_dmg_max ?? 0
                            }`}
                          />
                          <StatRow
                            label="Attack Power"
                            value={sanitizeStat(
                              char_stats.ranged_attack_power ?? 0,
                            )}
                          />
                          <StatRow
                            label="Speed"
                            value={(char_stats.ranged_speed ?? 0).toFixed(2)}
                          />
                          <StatRow
                            label="Haste"
                            value={(char_stats.ranged_haste ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Hit"
                            value={(char_stats.ranged_hit ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Critical Strike"
                            value={(char_stats.ranged_crit_pct ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Armor Penetration"
                            value={(char_stats.ranged_arp ?? 0).toFixed(2)}
                          />
                        </StatSection>
                      </div>
                    </div>

                    {/* Row 2: Melee | Spell */}
                    <div className="flex gap-8">
                      <div className="flex-1">
                        <StatSection title="Melee">
                          <StatRow
                            label="Damage"
                            value={`${char_stats.melee_dmg_min ?? 0} – ${
                              char_stats.melee_dmg_max ?? 0
                            }`}
                          />
                          <StatRow
                            label="Attack Power"
                            value={char_stats.attack_power ?? 0}
                          />
                          <StatRow
                            label="Speed"
                            value={(char_stats.melee_speed ?? 0).toFixed(2)}
                          />
                          <StatRow
                            label="Haste"
                            value={(char_stats.haste ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Hit"
                            value={(char_stats.hit ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Critical Strike"
                            value={(char_stats.crit_pct ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Armor Penetration"
                            value={(char_stats.arp ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Expertise"
                            value={char_stats.expertise ?? 0}
                          />
                        </StatSection>
                      </div>
                      <div className="flex-1">
                        <StatSection title="Spell">
                          <StatRow
                            label="Spell Power"
                            value={char_stats.spell_power ?? 0}
                          />
                          <StatRow
                            label="Haste"
                            value={(char_stats.spell_haste ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Hit"
                            value={(char_stats.spell_hit ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Spell Penetration"
                            value={(char_stats.spell_pen ?? 0).toFixed(2)}
                          />
                          <StatRow
                            label="Mana Regen"
                            value={(char_stats.mana_regen ?? 0).toFixed(2)}
                          />
                          <StatRow
                            label="Combat Regen"
                            value={(char_stats.combat_regen ?? 0).toFixed(2)}
                          />
                          <StatRow
                            label="Critical Strike"
                            value={(char_stats.spell_crit_pct ?? 0).toFixed(2)}
                            suffix="%"
                          />
                        </StatSection>
                      </div>
                    </div>

                    {/* Row 3: Resistances | Defense */}
                    <div className="flex gap-8">
                      <div className="flex-1">
                        <StatSection title="Resistances">
                          <StatRow
                            label="Arcane"
                            value={char_stats.res_arcane ?? 0}
                          />
                          <StatRow
                            label="Fire"
                            value={char_stats.res_fire ?? 0}
                          />
                          <StatRow
                            label="Frost"
                            value={char_stats.res_frost ?? 0}
                          />
                          <StatRow
                            label="Nature"
                            value={char_stats.res_nature ?? 0}
                          />
                          <StatRow
                            label="Shadow"
                            value={char_stats.res_shadow ?? 0}
                          />
                        </StatSection>
                      </div>
                      <div className="flex-1">
                        <StatSection title="Defense">
                          <StatRow
                            label="Defense"
                            value={char_stats.defense ?? 0}
                          />
                          <StatRow
                            label="Dodge"
                            value={(char_stats.dodge ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Parry"
                            value={(char_stats.parry ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Block"
                            value={(char_stats.block ?? 0).toFixed(2)}
                            suffix="%"
                          />
                          <StatRow
                            label="Resilience"
                            value={char_stats.resilience ?? 0}
                          />
                        </StatSection>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: General, Professions, Secondary Skills — separate boxes */}
              <div className="flex flex-col gap-6 w-[350px]">
                <div className="bg-armory-stat-section rounded-md p-6 flex flex-col gap-[9px]">
                  <div className="font-bold text-white pb-4 text-armory-section-title">
                    General
                  </div>
                  <GeneralStats charInfo={char_info} charStats={char_stats} />
                </div>

                <div className="bg-armory-stat-section rounded-md p-6 flex flex-col gap-[9px]">
                  <div className="font-bold text-white pb-4 text-armory-section-title">
                    Professions
                  </div>
                  <Professions skills={char_skills} />
                </div>

                <div className="bg-armory-stat-section rounded-md p-6 flex flex-col gap-[9px] flex-1">
                  <div className="font-bold text-white pb-4 text-armory-section-title">
                    Secondary Skills
                  </div>
                  <SecondarySkills skills={char_skills} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="px-10 py-[26px]">
          <div className="w-full border-t border-t-article-border text-[0.781rem]">
            <TalentTree talentTabs={talent_tabs ?? []} glyphs={glyphs ?? []} />
          </div>
        </div>
        <div className="px-10 py-[26px] pt-0">
          <div className="w-full border-t border-t-article-border pt-[1.625rem] flex justify-center">
            <ArenaStats brackets={arena_stats ?? []} />
          </div>
        </div>
      </div>
    </ClassBackground>
  );
}
