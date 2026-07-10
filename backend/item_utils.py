import re

PRIMARY_STAT_IDS = {0, 1, 3, 4, 5, 6, 7}
PRIMARY_STAT_ORDER = [4, 3, 7, 5, 6]

SECONDARY_STAT_IDS = {
    12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27,
    28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47,
}

CLASS_NAMES: dict[str, int] = {
    "Warrior": 1, "Paladin": 2, "Hunter": 4, "Rogue": 8,
    "Priest": 16, "DeathKnight": 32, "Shaman": 64, "Mage": 128,
    "Warlock": 256, "Druid": 1024,
}

ITEM_STAT_TYPES: dict[int, str] = {
    0: "Mana",
    1: "Health",
    3: "Agility",
    4: "Strength",
    5: "Intellect",
    6: "Spirit",
    7: "Stamina",
    12: "Defense Rating", #increases
    13: "Dodge Rating", #increases
    14: "Parry Rating", #increases
    15: "Block Rating", #increases
    48: "Block Value", #increases
    35: "Resilience Rating",
    16: "Hit Melee Rating",
    17: "Hit Ranged Rating",
    18: "Hit Spell Rating",
    31: "Hit Rating",
    19: "Crit Melee Rating",
    20: "Crit Ranged Rating",
    21: "Crit Spell Rating",
    32: "Critical Strike Rating",
    22: "Hit Taken Melee Rating",
    23: "Hit Taken Ranged Rating",
    24: "Hit Taken Spell Rating",
    33: "Hit Taken Rating",
    25: "Crit Taken Melee Rating",
    26: "Crit Taken Ranged Rating",
    27: "Crit Taken Spell Rating",
    34: "Crit Taken Rating",
    28: "Haste Melee Rating",
    29: "Haste Ranged Rating",
    30: "Haste Spell Rating",
    36: "Haste Rating",
    37: "Expertise Rating", #increases
    38: "Attack Power", #increases
    39: "Ranged Attack Power",
    40: "Feral Attack Power",
    41: "Spell Healing Done",
    42: "Spell Damage Done",
    43: "Mana Regeneration",
    44: "Armor Penetration Rating", #increases
    45: "Spell Power", #increases
    46: "Health Regen",
    47: "Spell Penetration",
}

ITEM_CLASS_MAP: dict[str, str] = {
    # weapons
    "2-0": "Axe",           # One-Handed Axe
    "2-1": "Axe",           # Two-Handed Axe
    "2-2": "Bow",
    "2-3": "Gun",
    "2-4": "Mace",          # One-Handed Mace
    "2-5": "Mace",          # Two-Handed Mace
    "2-6": "Polearm",
    "2-7": "Sword",         # One-Handed Sword
    "2-8": "Sword",         # Two-Handed Sword
    "2-10": "Staff",
    "2-13": "Fist Weapon",
    "2-14": "Miscellaneous",
    "2-15": "Dagger",
    "2-16": "Thrown",
    "2-18": "Crossbow",
    "2-19": "Wand",
    "2-20": "Fishing Pole",

    # armor
    "4-0": "Miscellaneous",
    "4-1": "Cloth",
    "4-2": "Leather",
    "4-3": "Mail",
    "4-4": "Plate",
    "4-6": "Shield",
    "4-7": "Libram",
    "4-8": "Idol",
    "4-9": "Totem",
    "4-10": "Sigil",
}

def calculate_weapon_speed(delay: int) -> str:
    return f"{delay / 1000:.2f}"

def calculate_weapon_dps(min_damage: float, max_damage: float, delay: int) -> str:
    avg_damage = (min_damage + max_damage) / 2
    dps = avg_damage / (delay / 1000)

    return f"({round(dps * 10) / 10} damage per second)"

def is_primary_stat(stat_id: int) -> bool:
    return stat_id in PRIMARY_STAT_IDS

def is_secondary_stat(stat_id: int) -> bool:
    return stat_id in SECONDARY_STAT_IDS

def get_stat_name(stat_id: int) -> str:
    return ITEM_STAT_TYPES.get(stat_id, f"Unknown Stat ({stat_id})")

def format_primary_stat(stat_id: int, stat_value: int) -> str:
    return f"+{stat_value} {get_stat_name(stat_id)}"

def classic_secondary_stat_format(stat_id: int, stat_value: int) -> str:
    if stat_id == 43:
        return f"Equip: Restores {stat_value} Mana per 5 sec."
    elif stat_id in (12, 13, 14, 15, 48, 37, 38, 44, 45):
        return f"Equip: Increases your {get_stat_name(stat_id)} by {stat_value}."
    
    return f"Equip: Improves your {get_stat_name(stat_id)} by {stat_value}."

def modern_secondary_stat_format(stat_id: int, stat_value: int) -> str:
    return f"+{stat_value} {get_stat_name(stat_id)}"

def format_secondary_stat(stat_id: int, stat_value: int) -> dict:
    return {
        "classic_tooltip": classic_secondary_stat_format(stat_id, stat_value),
        "modern_tooltip": modern_secondary_stat_format(stat_id, stat_value),
    }

def format_spell_tooltip(trigger_type: int, description: str) -> str:
    if trigger_type == 0:
        return f"Use: {description}"
    elif trigger_type == 2:
        return f"Chance on hit: {description}"
    
    return f"Equip: {description}"

def collect_stats(item: dict) -> list[dict]:
    stats = []
    for i in range(1, 7):
        stat_type = item.get(f"stat_modifier_bonus_stat{i}") or 0
        stat_value = item.get(f"stat_modifier_bonus_amount{i}") or 0

        if stat_type > 0 and stat_value > 0:
            stats.append({"type": stat_type, "value": stat_value})

    return stats

def format_stats(item: dict) -> dict:
    stats = collect_stats(item)

    primary = [
        {
            "type": s["type"],
            "name": get_stat_name(s["type"]),
            "value": s["value"],
            "formatted": format_primary_stat(s["type"], s["value"]),
        }
        for stat_id in PRIMARY_STAT_ORDER
        for s in stats if s["type"] == stat_id and is_primary_stat(s["type"])
    ]

    secondary = [
        {
            "type": s["type"],
            "name": get_stat_name(s["type"]),
            "value": s["value"],
            **format_secondary_stat(s["type"], s["value"]),
        }
        for s in stats if is_secondary_stat(s["type"])
    ]

    return {"primary": primary, "secondary": secondary}

def get_allowed_classes(class_value: int) -> str | None:
    if class_value in (-1, 262143, 1535, 32767):
        return None
    names = [
        "Death Knight" if name == "DeathKnight" else name
        for name, value in CLASS_NAMES.items()
        if value != 0 and (class_value & value) == value
    ]
    return f"Classes: {', '.join(names)}" if names else None

def get_item_flags(flags: int, item_name: str, item_level: int, limit_category: dict | None = None, stackable: int = 0, max_count: int = 0) -> list[str]:
    result = []

    arena_season = get_arena_season(item_name, item_level)
    if arena_season:
        result.append(arena_season)
    elif (flags & 8) == 8:
        result.append("Heroic")

    if limit_category:
        name = limit_category["Name"].strip('"')
        quantity = limit_category["Quantity"]
        
        if stackable == 1 and max_count == 1:
            result.append("Unique")
        elif stackable == 1 and max_count == 0:
            result.append("Unique-Equipped")

        result.append(f'Unique-Equipped: {name} ({quantity})')

    return result

def get_arena_season(item_name: str, item_level: int) -> str | None:
    if re.match(r"^Wrathful Gladiator's", item_name):
        return "Season 8 Elite" if item_level == 277 else "Season 8"
    if re.match(r"^Relentless Gladiator's", item_name):
        return "Season 7 Elite" if item_level == 258 else "Season 7"
    if re.match(r"^Furious Gladiator's", item_name):
        return "Season 6 Elite" if item_level == 252 else "Season 6"
    if re.match(r"^Deadly Gladiator's", item_name):
        return "Season 5"
    if re.match(r"^Brutal Gladiator's", item_name):
        return "Season 4"
    if re.match(r"^Vengeful Gladiator's", item_name):
        return "Season 3"
    if re.match(r"^Merciless Gladiator's", item_name):
        return "Season 2"
    if re.match(r"^Gladiator's", item_name):
        return "Season 1"
    
    return None

def get_item_class(class_id: int, sub_class_id: int) -> str | None:
    return ITEM_CLASS_MAP.get(f"{class_id}-{sub_class_id}")