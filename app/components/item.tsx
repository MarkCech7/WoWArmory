import {
  gemIcons,
  socketNames,
  socketIcons,
  getQualityTextColor,
} from "./constants";
import React from "react";
import { enchantNamesById } from "./enchant-names";

type SetPiece = { item_id: number; name: string; equipped: boolean };
type SetSpell = {
  spell_id: number;
  threshold: number;
  description: string;
  active: boolean;
};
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

export function getGemIconById(
  gemId: number | undefined,
  socketColor: number | undefined,
): React.ReactNode {
  if (gemId && gemIcons[gemId]) {
    return (
      <span>
        <img
          src={`/app/assets/icons/${gemIcons[gemId]}.png`}
          alt={`Gem ${gemId}`}
          className="max-w-[15px] max-h-[15px]"
        />
      </span>
    );
  }

  if (socketColor && socketIcons[socketColor]) {
    return (
      <img
        src={`/app/assets/icons/${socketIcons[socketColor]}.png`}
        alt="Empty socket"
        className="max-w-[15px] max-h-[15px]"
      />
    );
  }

  return null;
}

export function getGemBonusById(bonusId: number): React.ReactNode {
  const bonusName = enchantNamesById[bonusId];
  return bonusName;
}

export function getFlags(
  flagsValue: number,
  flagsDefinition: Record<string, number>,
): string[] {
  return Object.entries(flagsDefinition)
    .filter(([_, value]) => (flagsValue & value) === value)
    .map(([name, _]) => name);
}

export function ItemSetTooltip({
  setId,
  itemSetData,
}: {
  setId: number;
  itemSetData: Record<number, ItemSetInfo> | undefined;
}) {
  const set = itemSetData?.[setId];
  if (!set) return null;

  return (
    <div className="mt-1">
      <div className="pb-[10px]" />
      <div className="text-wow-gold">
        {set.name.replace(/"/g, "")} ({set.equipped_count}/{set.pieces.length})
      </div>
      {set.pieces.map((piece) => (
        <div
          key={piece.item_id}
          className={`pl-2 ${
            piece.equipped ? "text-wow-stagger pl-2" : "text-wow-gray pl-2"
          }`}
        >
          {piece.name}
        </div>
      ))}
      {set.spells.length > 0 && <div className="pb-[6px]" />}
      {set.spells.map((spell) => (
        <div
          key={spell.spell_id}
          className={spell.active ? "text-wow-uncommon" : "text-wow-gray"}
        >
          {!spell.active && `(${spell.threshold}) `}
          Set: {spell.description}
        </div>
      ))}
    </div>
  );
}

export function ItemTooltip(props: {
  slot: any;
  item_set_data: Record<number, any>;
}) {
  const { slot, item_set_data } = props;

  const enchantments: Record<number, Enchantment> = {};
  slot.enchantments.forEach((i: Enchantment) => {
    enchantments[i.index] = i;
  });

  const SOCKET_ENCHANT_IDS = [3717, 3723, 3729];
  const baseSocketColors = [
    slot.socket_type1,
    slot.socket_type2,
    slot.socket_type3,
  ].filter(Boolean) as number[];
  const hasSocketEnchant = Object.values(enchantments).some(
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
    slot.flags?.find((f: string) => f.startsWith("Season") || f === "Heroic") ??
    null;
  const uniqueFlags =
    slot.flags?.filter(
      (f: string) => f === "Unique" || f.startsWith("Unique-Equipped"),
    ) ?? [];

  return (
    <>
      <div
        className={`${getQualityTextColor(
          slot.overall_quality_id,
        )} text-[14px]`}
      >
        {slot.item_name}
      </div>
      <div className="text-wow-uncommon">{heroicOrSeason}</div>
      <div className="text-wow-gold">Item Level {slot.item_level}</div>
      {slot.transmog_item_name && (
        <div className="text-wow-transmog">
          Transmogrified to:
          <br />
          {slot.transmog_item_name}
        </div>
      )}
      <div>Binds when picked up</div>
      <div>
        {uniqueFlags.map((f: string, i: number) => (
          <div key={i}>{f}</div>
        ))}
      </div>
      <div className="flex flex-row justify-between">
        <div className="text-gray-300">{slot.slot_name}</div>
        <div className="text-gray-300">{slot.item_class}</div>
      </div>
      {slot.resistances1 ? <div>{slot.resistances1} Armor</div> : null}
      {slot.min_damage1 && slot.max_damage1 ? (
        <div>
          <div className="flex flex-row justify-between">
            <div>
              {slot.min_damage1} - {slot.max_damage1} Damage
            </div>
            <div>{slot.weapon_speed}</div>
          </div>
          <div>{slot.weapon_dps}</div>
        </div>
      ) : null}
      <div>
        {(slot.stats?.primary ?? []).map((s: any, idx: number) => (
          <div key={`primary-${s.type}-${idx}`}>{s.formatted}</div>
        ))}
      </div>
      {shouldAddSpacer && <div className="pb-[10px]" />}
      {hasEnchant && (
        <>
          <div className="text-wow-uncommon">{enchantments[0].name}</div>
          {onlyEnchant && <div className="pb-[10px]" />}
        </>
      )}
      {[0, 1, 2].map((idx) => {
        const gem = enchantments[idx + 2];
        const socketColor = socketColors[idx];
        const isMetaGem = slot.slot === 0;
        if (!socketColor) return null;
        return (
          <div key={idx} className="flex flex-row items-top gap-2">
            <div>{getGemIconById(gem?.id, socketColor)}</div>
            {gem ? (
              <div className="flex flex-col">
                <div>{gem.name}</div>
                {isMetaGem && (gem.meta_gem_conditions ?? []).length > 0 && (
                  <div>
                    {gem.meta_gem_conditions?.map(
                      (condition: string, i: number) => (
                        <div key={i} className="leading-tight pl-2">
                          {condition}
                        </div>
                      ),
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-wow-gray">{socketNames[socketColor]}</div>
            )}
          </div>
        );
      })}
      <div>
        {enchantments[5] ? (
          <div className="text-wow-uncommon">
            Socket Bonus: {enchantments[5].name}
            <div className="pb-[10px]" />
          </div>
        ) : slot.socket_match_enchantment_id ? (
          <div className="text-wow-gray">
            Socket Bonus: {getGemBonusById(slot.socket_match_enchantment_id)}
            <div className="pb-[10px]" />
          </div>
        ) : null}
      </div>
      {slot.max_durability ? (
        <div>
          Durability: {slot.max_durability} / {slot.max_durability}
        </div>
      ) : null}
      {slot.allowed_classes && <div>{slot.allowed_classes}</div>}
      {slot.required_level && slot.required_level > 1 ? (
        <div>Requires Level {slot.required_level}</div>
      ) : null}
      <div className="text-wow-uncommon">
        {(slot.stats?.secondary ?? []).map((s: any, i: number) => (
          <div key={i}>{s.classic_tooltip}</div>
        ))}
      </div>
      <div className="text-wow-uncommon">
        {slot.description || null}
        {slot.item_set ? (
          <ItemSetTooltip setId={slot.item_set} itemSetData={item_set_data} />
        ) : null}
      </div>
    </>
  );
}
