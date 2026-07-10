import type { ReactNode } from "react";
import humanMale from "~/assets/race/human-male.webp";
import humanFemale from "~/assets/race/human-female.webp";
import orcMale from "~/assets/race/orc-male.webp";
import orcFemale from "~/assets/race/orc-female.webp";
import dwarfMale from "~/assets/race/dwarf-male.webp";
import dwarfFemale from "~/assets/race/dwarf-female.webp";
import nelfMale from "~/assets/race/night-elf-male.webp";
import nelfFemale from "~/assets/race/night-elf-female.webp";
import undeadMale from "~/assets/race/undead-male.webp";
import undeadFemale from "~/assets/race/undead-female.webp";
import taurenMale from "~/assets/race/tauren-male.webp";
import taurenFemale from "~/assets/race/tauren-female.webp";
import gnomeMale from "~/assets/race/gnome-male.webp";
import gnomeFemale from "~/assets/race/gnome-female.webp";
import trollMale from "~/assets/race/troll-male.webp";
import trollFemale from "~/assets/race/troll-female.webp";
import belfMale from "~/assets/race/blood-elf-male.webp";
import belfFemale from "~/assets/race/blood-elf-female.webp";
import draeneiMale from "~/assets/race/draenei-male.webp";
import draeneiFemale from "~/assets/race/draenei-female.webp";
import alliance from "~/assets/faction/alliance.svg";
import horde from "~/assets/faction/horde.svg";
import allianceArmory from "~/assets/faction/armoryalliance.png";
import hordeArmory from "~/assets/faction/armoryhorde.png";
import allianceArmoryBackground from "~/assets/armory-bg/alliance_armory_bg.png";
import hordeArmoryBackground from "~/assets/armory-bg/horde_armory_bg.png";
import charavatar from "~/assets/armory-bg/ac.jpg";
import charavatar2 from "~/assets/armory-bg/cw.png";
import humanMaleWarrior from "~/assets/raceclass/human-male-warrior.webp";
import humanFemaleWarrior from "~/assets/raceclass/human-female-warrior.webp";
import humanMalePaladin from "~/assets/raceclass/human-male-paladin.webp";
import humanFemalePaladin from "~/assets/raceclass/human-female-paladin.webp";
import humanMaleRogue from "~/assets/raceclass/human-male-rogue.webp";
import humanFemaleRogue from "~/assets/raceclass/human-female-rogue.webp";
import humanMalePriest from "~/assets/raceclass/human-male-priest.webp";
import humanFemalePriest from "~/assets/raceclass/human-female-priest.webp";
import humanMaleMage from "~/assets/raceclass/human-male-mage.webp";
import humanFemaleMage from "~/assets/raceclass/human-female-mage.webp";
import humanMaleWarlock from "~/assets/raceclass/human-male-warlock.webp";
import humanFemaleWarlock from "~/assets/raceclass/human-female-warlock.webp";
import humanMaleDeathKnight from "~/assets/raceclass/human-male-death-knight.webp";
import humanFemaleDeathKnight from "~/assets/raceclass/human-female-death-knight.webp";
import orcMaleWarrior from "~/assets/raceclass/orc-male-warrior.webp";
import orcFemaleWarrior from "~/assets/raceclass/orc-female-warrior.webp";
import orcMaleHunter from "~/assets/raceclass/orc-male-hunter.webp";
import orcFemaleHunter from "~/assets/raceclass/orc-female-hunter.webp";
import orcMaleRogue from "~/assets/raceclass/orc-male-rogue.webp";
import orcFemaleRogue from "~/assets/raceclass/orc-female-rogue.webp";
import orcMaleShaman from "~/assets/raceclass/orc-male-shaman.webp";
import orcFemaleShaman from "~/assets/raceclass/orc-female-shaman.webp";
import orcMaleWarlock from "~/assets/raceclass/orc-male-warlock.webp";
import orcFemaleWarlock from "~/assets/raceclass/orc-female-warlock.webp";
import orcMaleDeathKnight from "~/assets/raceclass/orc-male-death-knight.webp";
import orcFemaleDeathKnight from "~/assets/raceclass/orc-female-death-knight.webp";
import dwarfMaleWarrior from "~/assets/raceclass/dwarf-male-warrior.webp";
import dwarfFemaleWarrior from "~/assets/raceclass/dwarf-female-warrior.webp";
import dwarfMalePaladin from "~/assets/raceclass/dwarf-male-paladin.webp";
import dwarfFemalePaladin from "~/assets/raceclass/dwarf-female-paladin.webp";
import dwarfMaleHunter from "~/assets/raceclass/dwarf-male-hunter.webp";
import dwarfFemaleHunter from "~/assets/raceclass/dwarf-female-hunter.webp";
import dwarfMaleRogue from "~/assets/raceclass/dwarf-male-rogue.webp";
import dwarfFemaleRogue from "~/assets/raceclass/dwarf-female-rogue.webp";
import dwarfMalePriest from "~/assets/raceclass/dwarf-male-priest.webp";
import dwarfFemalePriest from "~/assets/raceclass/dwarf-female-priest.webp";
import dwarfMaleDeathKnight from "~/assets/raceclass/dwarf-male-death-knight.webp";
import dwarfFemaleDeathKnight from "~/assets/raceclass/dwarf-female-death-knight.webp";
import nelfMaleWarrior from "~/assets/raceclass/night-elf-male-warrior.webp";
import nelfFemaleWarrior from "~/assets/raceclass/night-elf-female-warrior.webp";
import nelfMaleHunter from "~/assets/raceclass/night-elf-male-hunter.webp";
import nelfFemaleHunter from "~/assets/raceclass/night-elf-female-hunter.webp";
import nelfMaleRogue from "~/assets/raceclass/night-elf-male-rogue.webp";
import nelfFemaleRogue from "~/assets/raceclass/night-elf-female-rogue.webp";
import nelfMalePriest from "~/assets/raceclass/night-elf-male-priest.webp";
import nelfFemalePriest from "~/assets/raceclass/night-elf-female-priest.webp";
import nelfMaleDruid from "~/assets/raceclass/night-elf-male-druid.webp";
import nelfFemaleDruid from "~/assets/raceclass/night-elf-female-druid.webp";
import nelfMaleDeathKnight from "~/assets/raceclass/night-elf-male-death-knight.webp";
import nelfFemaleDeathKnight from "~/assets/raceclass/night-elf-female-death-knight.webp";
import undeadMaleWarrior from "~/assets/raceclass/undead-male-warrior.webp";
import undeadFemaleWarrior from "~/assets/raceclass/undead-female-warrior.webp";
import undeadMaleRogue from "~/assets/raceclass/undead-male-rogue.webp";
import undeadFemaleRogue from "~/assets/raceclass/undead-female-rogue.webp";
import undeadMalePriest from "~/assets/raceclass/undead-male-priest.webp";
import undeadFemalePriest from "~/assets/raceclass/undead-female-priest.webp";
import undeadMaleMage from "~/assets/raceclass/undead-male-mage.webp";
import undeadFemaleMage from "~/assets/raceclass/undead-female-mage.webp";
import undeadMaleWarlock from "~/assets/raceclass/undead-male-warlock.webp";
import undeadFemaleWarlock from "~/assets/raceclass/undead-female-warlock.webp";
import undeadMaleDeathKnight from "~/assets/raceclass/undead-male-death-knight.webp";
import undeadFemaleDeathKnight from "~/assets/raceclass/undead-female-death-knight.webp";
import taurenMaleWarrior from "~/assets/raceclass/tauren-male-warrior.webp";
import taurenFemaleWarrior from "~/assets/raceclass/tauren-female-warrior.webp";
import taurenMaleHunter from "~/assets/raceclass/tauren-male-hunter.webp";
import taurenFemaleHunter from "~/assets/raceclass/tauren-female-hunter.webp";
import taurenMaleShaman from "~/assets/raceclass/tauren-male-shaman.webp";
import taurenFemaleShaman from "~/assets/raceclass/tauren-female-shaman.webp";
import taurenMaleDruid from "~/assets/raceclass/tauren-male-druid.webp";
import taurenFemaleDruid from "~/assets/raceclass/tauren-female-druid.webp";
import taurenMaleDeathKnight from "~/assets/raceclass/tauren-male-death-knight.webp";
import taurenFemaleDeathKnight from "~/assets/raceclass/tauren-female-death-knight.webp";
import gnomeMaleWarrior from "~/assets/raceclass/gnome-male-warrior.webp";
import gnomeFemaleWarrior from "~/assets/raceclass/gnome-female-warrior.webp";
import gnomeMaleRogue from "~/assets/raceclass/gnome-male-rogue.webp";
import gnomeFemaleRogue from "~/assets/raceclass/gnome-female-rogue.webp";
import gnomeMaleMage from "~/assets/raceclass/gnome-male-mage.webp";
import gnomeFemaleMage from "~/assets/raceclass/gnome-female-mage.webp";
import gnomeMaleWarlock from "~/assets/raceclass/gnome-male-warlock.webp";
import gnomeFemaleWarlock from "~/assets/raceclass/gnome-female-warlock.webp";
import gnomeMaleDeathKnight from "~/assets/raceclass/gnome-male-death-knight.webp";
import gnomeFemaleDeathKnight from "~/assets/raceclass/gnome-female-death-knight.webp";
import trollMaleWarrior from "~/assets/raceclass/troll-male-warrior.webp";
import trollFemaleWarrior from "~/assets/raceclass/troll-female-warrior.webp";
import trollMaleHunter from "~/assets/raceclass/troll-male-hunter.webp";
import trollFemaleHunter from "~/assets/raceclass/troll-female-hunter.webp";
import trollMaleRogue from "~/assets/raceclass/troll-male-rogue.webp";
import trollFemaleRogue from "~/assets/raceclass/troll-female-rogue.webp";
import trollMalePriest from "~/assets/raceclass/troll-male-priest.webp";
import trollFemalePriest from "~/assets/raceclass/troll-female-priest.webp";
import trollMaleShaman from "~/assets/raceclass/troll-male-shaman.webp";
import trollFemaleShaman from "~/assets/raceclass/troll-female-shaman.webp";
import trollMaleMage from "~/assets/raceclass/troll-male-mage.webp";
import trollFemaleMage from "~/assets/raceclass/troll-female-mage.webp";
import trollMaleDeathKnight from "~/assets/raceclass/troll-male-death-knight.webp";
import trollFemaleDeathKnight from "~/assets/raceclass/troll-female-death-knight.webp";
import belfMalePaladin from "~/assets/raceclass/blood-elf-male-paladin.webp";
import belfFemalePaladin from "~/assets/raceclass/blood-elf-female-paladin.webp";
import belfMaleHunter from "~/assets/raceclass/blood-elf-male-hunter.webp";
import belfFemaleHunter from "~/assets/raceclass/blood-elf-female-hunter.webp";
import belfMaleRogue from "~/assets/raceclass/blood-elf-male-rogue.webp";
import belfFemaleRogue from "~/assets/raceclass/blood-elf-female-rogue.webp";
import belfMalePriest from "~/assets/raceclass/blood-elf-male-priest.webp";
import belfFemalePriest from "~/assets/raceclass/blood-elf-female-priest.webp";
import belfMaleMage from "~/assets/raceclass/blood-elf-male-mage.webp";
import belfFemaleMage from "~/assets/raceclass/blood-elf-female-mage.webp";
import belfMaleWarlock from "~/assets/raceclass/blood-elf-male-warlock.webp";
import belfFemaleWarlock from "~/assets/raceclass/blood-elf-female-warlock.webp";
import belfMaleDeathKnight from "~/assets/raceclass/blood-elf-male-death-knight.webp";
import belfFemaleDeathKnight from "~/assets/raceclass/blood-elf-female-death-knight.webp";
import draeneiMaleWarrior from "~/assets/raceclass/draenei-male-warrior.webp";
import draeneiFemaleWarrior from "~/assets/raceclass/draenei-female-warrior.webp";
import draeneiMalePaladin from "~/assets/raceclass/draenei-male-paladin.webp";
import draeneiFemalePaladin from "~/assets/raceclass/draenei-female-paladin.webp";
import draeneiMaleHunter from "~/assets/raceclass/draenei-male-hunter.webp";
import draeneiFemaleHunter from "~/assets/raceclass/draenei-female-hunter.webp";
import draeneiMalePriest from "~/assets/raceclass/draenei-male-priest.webp";
import draeneiFemalePriest from "~/assets/raceclass/draenei-female-priest.webp";
import draeneiMaleShaman from "~/assets/raceclass/draenei-male-shaman.webp";
import draeneiFemaleShaman from "~/assets/raceclass/draenei-female-shaman.webp";
import draeneiMaleMage from "~/assets/raceclass/draenei-male-mage.webp";
import draeneiFemaleMage from "~/assets/raceclass/draenei-female-mage.webp";
import draeneiMaleDeathKnight from "~/assets/raceclass/draenei-male-death-knight.webp";
import draeneiFemaleDeathKnight from "~/assets/raceclass/draenei-female-death-knight.webp";

// Lookup mapa: raceId-gender-classId -> src
const raceGenderClassMap: Record<string, string> = {
  // Human (1) - classes: 1,2,3,4,5,8,9,6
  "1-0-1": humanMaleWarrior,
  "1-1-1": humanFemaleWarrior,
  "1-0-2": humanMalePaladin,
  "1-1-2": humanFemalePaladin,
  "1-0-4": humanMaleRogue,
  "1-1-4": humanFemaleRogue,
  "1-0-5": humanMalePriest,
  "1-1-5": humanFemalePriest,
  "1-0-8": humanMaleMage,
  "1-1-8": humanFemaleMage,
  "1-0-9": humanMaleWarlock,
  "1-1-9": humanFemaleWarlock,
  "1-0-6": humanMaleDeathKnight,
  "1-1-6": humanFemaleDeathKnight,
  // Orc (2) - classes: 1,3,4,7,9,6
  "2-0-1": orcMaleWarrior,
  "2-1-1": orcFemaleWarrior,
  "2-0-3": orcMaleHunter,
  "2-1-3": orcFemaleHunter,
  "2-0-4": orcMaleRogue,
  "2-1-4": orcFemaleRogue,
  "2-0-7": orcMaleShaman,
  "2-1-7": orcFemaleShaman,
  "2-0-9": orcMaleWarlock,
  "2-1-9": orcFemaleWarlock,
  "2-0-6": orcMaleDeathKnight,
  "2-1-6": orcFemaleDeathKnight,
  // Dwarf (3) - classes: 1,2,3,4,5,8,6
  "3-0-1": dwarfMaleWarrior,
  "3-1-1": dwarfFemaleWarrior,
  "3-0-2": dwarfMalePaladin,
  "3-1-2": dwarfFemalePaladin,
  "3-0-3": dwarfMaleHunter,
  "3-1-3": dwarfFemaleHunter,
  "3-0-4": dwarfMaleRogue,
  "3-1-4": dwarfFemaleRogue,
  "3-0-5": dwarfMalePriest,
  "3-1-5": dwarfFemalePriest,
  "3-0-6": dwarfMaleDeathKnight,
  "3-1-6": dwarfFemaleDeathKnight,
  // Night Elf (4) - classes: 1,3,4,5,11,6
  "4-0-1": nelfMaleWarrior,
  "4-1-1": nelfFemaleWarrior,
  "4-0-3": nelfMaleHunter,
  "4-1-3": nelfFemaleHunter,
  "4-0-4": nelfMaleRogue,
  "4-1-4": nelfFemaleRogue,
  "4-0-5": nelfMalePriest,
  "4-1-5": nelfFemalePriest,
  "4-0-11": nelfMaleDruid,
  "4-1-11": nelfFemaleDruid,
  "4-0-6": nelfMaleDeathKnight,
  "4-1-6": nelfFemaleDeathKnight,
  // Undead (5) - classes: 1,4,5,8,9,6
  "5-0-1": undeadMaleWarrior,
  "5-1-1": undeadFemaleWarrior,
  "5-0-4": undeadMaleRogue,
  "5-1-4": undeadFemaleRogue,
  "5-0-5": undeadMalePriest,
  "5-1-5": undeadFemalePriest,
  "5-0-8": undeadMaleMage,
  "5-1-8": undeadFemaleMage,
  "5-0-9": undeadMaleWarlock,
  "5-1-9": undeadFemaleWarlock,
  "5-0-6": undeadMaleDeathKnight,
  "5-1-6": undeadFemaleDeathKnight,
  // Tauren (6) - classes: 1,3,7,11,6
  "6-0-1": taurenMaleWarrior,
  "6-1-1": taurenFemaleWarrior,
  "6-0-3": taurenMaleHunter,
  "6-1-3": taurenFemaleHunter,
  "6-0-7": taurenMaleShaman,
  "6-1-7": taurenFemaleShaman,
  "6-0-11": taurenMaleDruid,
  "6-1-11": taurenFemaleDruid,
  "6-0-6": taurenMaleDeathKnight,
  "6-1-6": taurenFemaleDeathKnight,
  // Gnome (7) - classes: 1,4,8,9,6
  "7-0-1": gnomeMaleWarrior,
  "7-1-1": gnomeFemaleWarrior,
  "7-0-4": gnomeMaleRogue,
  "7-1-4": gnomeFemaleRogue,
  "7-0-8": gnomeMaleMage,
  "7-1-8": gnomeFemaleMage,
  "7-0-9": gnomeMaleWarlock,
  "7-1-9": gnomeFemaleWarlock,
  "7-0-6": gnomeMaleDeathKnight,
  "7-1-6": gnomeFemaleDeathKnight,
  // Troll (8) - classes: 1,3,4,5,7,8,6
  "8-0-1": trollMaleWarrior,
  "8-1-1": trollFemaleWarrior,
  "8-0-3": trollMaleHunter,
  "8-1-3": trollFemaleHunter,
  "8-0-4": trollMaleRogue,
  "8-1-4": trollFemaleRogue,
  "8-0-5": trollMalePriest,
  "8-1-5": trollFemalePriest,
  "8-0-7": trollMaleShaman,
  "8-1-7": trollFemaleShaman,
  "8-0-8": trollMaleMage,
  "8-1-8": trollFemaleMage,
  "8-0-6": trollMaleDeathKnight,
  "8-1-6": trollFemaleDeathKnight,
  // Blood Elf (10) - classes: 2,3,4,5,8,9,6
  "10-0-2": belfMalePaladin,
  "10-1-2": belfFemalePaladin,
  "10-0-3": belfMaleHunter,
  "10-1-3": belfFemaleHunter,
  "10-0-4": belfMaleRogue,
  "10-1-4": belfFemaleRogue,
  "10-0-5": belfMalePriest,
  "10-1-5": belfFemalePriest,
  "10-0-8": belfMaleMage,
  "10-1-8": belfFemaleMage,
  "10-0-9": belfMaleWarlock,
  "10-1-9": belfFemaleWarlock,
  "10-0-6": belfMaleDeathKnight,
  "10-1-6": belfFemaleDeathKnight,
  // Draenei (11) - classes: 1,2,3,5,7,8,6
  "11-0-1": draeneiMaleWarrior,
  "11-1-1": draeneiFemaleWarrior,
  "11-0-2": draeneiMalePaladin,
  "11-1-2": draeneiFemalePaladin,
  "11-0-3": draeneiMaleHunter,
  "11-1-3": draeneiFemaleHunter,
  "11-0-5": draeneiMalePriest,
  "11-1-5": draeneiFemalePriest,
  "11-0-7": draeneiMaleShaman,
  "11-1-7": draeneiFemaleShaman,
  "11-0-8": draeneiMaleMage,
  "11-1-8": draeneiFemaleMage,
  "11-0-6": draeneiMaleDeathKnight,
  "11-1-6": draeneiFemaleDeathKnight,
};

export function RaceGenderClass(props: {
  raceId: number;
  gender: number;
  classId: number;
  guid: number;
}) {
  const key = `${props.raceId}-${props.gender}-${props.classId}`;
  const src = raceGenderClassMap[key];
  if (props.guid === 1) {
    return (
      <img
        className="w-[42px] h-[42px] border border-[#541f09] group-hover:border-white/60"
        src={charavatar2}
        alt={charavatar2}
      />
    );
  }
  if (props.guid === 34) {
    return (
      <img
        className="w-[42px] h-[42px] border border-[#541f09] group-hover:border-white/60"
        src={charavatar}
        alt={charavatar}
      />
    );
  }
  return (
    <img
      className="w-[42px] h-[42px] border border-[#541f09] group-hover:border-white/60"
      src={src}
      alt={key}
    />
  );
}

export function CharRace(props: { raceId: number; gender: number }) {
  let src = "";
  let alt = "";
  switch (`${props.raceId}-${props.gender}`) {
    case `1-0`:
      src = humanMale;
      alt = "Human Male";
      break;
    case `1-1`:
      src = humanFemale;
      alt = "Human Female";
      break;
    case `2-0`:
      src = orcMale;
      alt = "Orc Male";
      break;
    case `2-1`:
      src = orcFemale;
      alt = "Orc Female";
      break;
    case `3-0`:
      src = dwarfMale;
      alt = "Dwarf Male";
      break;
    case `3-1`:
      src = dwarfFemale;
      alt = "Dwarf Female";
      break;
    case `4-0`:
      src = nelfMale;
      alt = "Night Elf Male";
      break;
    case `4-1`:
      src = nelfFemale;
      alt = "Night Elf Female";
      break;
    case `5-0`:
      src = undeadMale;
      alt = "Undead Male";
      break;
    case `5-1`:
      src = undeadFemale;
      alt = "Undead Female";
      break;
    case `6-0`:
      src = taurenMale;
      alt = "Tauren Male";
      break;
    case `6-1`:
      src = taurenFemale;
      alt = "Tauren Female";
      break;
    case `7-0`:
      src = gnomeMale;
      alt = "Gnome Male";
      break;
    case `7-1`:
      src = gnomeFemale;
      alt = "Gnome Female";
    case `8-0`:
      src = trollMale;
      alt = "Troll Male";
      break;
    case `8-1`:
      src = trollFemale;
      alt = "Troll Female";
      break;
    case `10-0`:
      src = belfMale;
      alt = "Blood Elf Male";
      break;
    case `10-1`:
      src = belfFemale;
      alt = "Blood Elf Female";
      break;
    case `11-0`:
      src = draeneiMale;
      alt = "Draenei Male";
      break;
    case `11-1`:
      src = draeneiFemale;
      alt = "Draenei Female";
      break;
  }
  return <img className="w-9 h-9" src={src} alt={alt} />;
}

export function Faction(props: { raceId: number }) {
  let src = "";
  let alt = "";
  if (
    props.raceId === 1 ||
    props.raceId === 3 ||
    props.raceId === 4 ||
    props.raceId === 7 ||
    props.raceId === 11
  ) {
    src = alliance;
    alt = "Alliance";
  } else {
    src = horde;
    alt = "Horde";
  }
  return <img className="w-9 h-9" src={src} alt={alt} />;
}

export function ArmoryFaction(props: { raceId: number }) {
  let src = "";
  let alt = "";
  if (
    props.raceId === 1 ||
    props.raceId === 3 ||
    props.raceId === 4 ||
    props.raceId === 7 ||
    props.raceId === 11
  ) {
    src = allianceArmory;
    alt = "Alliance";
  } else {
    src = hordeArmory;
    alt = "Horde";
  }

  return (
    <span
      style={{
        display: "inline-block",
        width: "2.6rem",
        height: "1.2rem",
        overflow: "visible",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: "2.2rem",
          height: "2.4rem",
          objectFit: "fill",
          position: "absolute",
          top: "50%",
          right: "0%",
          transform: "translateY(-50%)",
        }}
        className="brightness-125"
      />
    </span>
  );
}

export function ArmoryFactionBackground(props: { raceId: number }) {
  if (
    props.raceId === 1 ||
    props.raceId === 3 ||
    props.raceId === 4 ||
    props.raceId === 7 ||
    props.raceId === 11
  ) {
    return allianceArmoryBackground;
  }
  return hordeArmoryBackground;
}

/* faction
0 - alliance
1 - horde */

/* gender 
0 - male 
1 - female
*/
