import { ArmoryFactionBackground } from "~/components/race";
import char from "~/assets/armory-bg/chartest2.png";
import char2 from "~/assets/armory-bg/human-male.png";
import chare from "~/assets/armory-bg/chare.png";
import deathknightBackground from "~/assets/background/armory_bg_class_death_knight.jpg";
import druidBackground from "~/assets/background/armory_bg_class_druid.jpg";
import hunterBackground from "~/assets/background/armory_bg_class_hunter.jpg";
import mageBackground from "~/assets/background/armory_bg_class_mage.jpg";
import paladinBackground from "~/assets/background/armory_bg_class_paladin.jpg";
import priestBackground from "~/assets/background/armory_bg_class_priest.jpg";
import rogueBackground from "~/assets/background/armory_bg_class_rogue.jpg";
import shamanBackground from "~/assets/background/armory_bg_class_shaman.jpg";
import warlockBackground from "~/assets/background/armory_bg_class_warlock.jpg";
import warriorBackground from "~/assets/background/armory_bg_class_warrior.jpg";
import type { ReactNode } from "react";
import { useRef, useEffect, useState } from "react";

export default function ArmoryBackground(props: {
  raceId: number;
  children: ReactNode;
}) {
  let bg = ArmoryFactionBackground(props);
  return (
    <div className="items-center flex bg-no-repeat relative text-white overflow-hidden">
      {/*<div className="text-white w-fit flex overflow-hidden justify-center h-[790px] bg-no-repeat relative bg-[length:110%_120%] bg-[position:35%_90%]">*/}
      <div className="pointer-events-none absolute inset-0 z-[5]">
        {/* LEFT fade (icons start here) #2a180d #1a0f08 #2a180d,*/}
        {/*<div
          className="absolute left-0 top-0 h-full w-[250px]"
          style={{
            background: "linear-gradient(to right, #1f1105, rgba(0,0,0,0.01))",
          }}
        />*/}

        {/* RIGHT fade */}
        {/*<div
          className="absolute right-0 top-0 h-full w-[250px]"
          style={{
            background: "linear-gradient(to left, #1f1105, rgba(0,0,0,0.01))",
          }}
        />*/}

        {/* TOP fade */}
        {/*<div
          className="absolute top-0 left-0 w-full h-[270px]"
          style={{
            background: "linear-gradient(to bottom, #1f1105, rgba(0,0,0,0.01))",
          }}
        />*/}

        {/* BOTTOM fade */}
        {/*<div
          className="absolute bottom-0 left-0 w-full h-[120px]"
          style={{
            background: "linear-gradient(to top, #1f1105, rgba(0,0,0,0.01))",
          }}
        />*/}
      </div>

      <div className="absolute inset-0 backdrop-blur-[0.5px]"></div>
      <CharacterImage raceId={props.raceId} />
      {/*<div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-15" />*/}
      <div className="relative z-10 w-full h-full flex flex-col items-center">
        {props.children}
      </div>
    </div>
  );
}

export function CharacterImage(props: { raceId: number }) {
  let img = char;

  switch (props.raceId) {
    case 1:
      img = char;
      break;
    case 10:
      img = chare;
      break;
  }

  return (
    <div className="absolute left-[150px] top-0 translate-y-[-30px] pointer-events-none flex justify-center items-end z-[9]">
      <img
        src={img}
        alt="Character"
        className="w-[1200px] h-[950px] object-contain brightness-115"
      />
    </div>
  );
}

type ClassBackgroundProps = {
  className: string;
  children: ReactNode;
};

export function ClassBackground({ className, children }: ClassBackgroundProps) {
  let classBackground = "";

  switch (className) {
    case "Death Knight":
      classBackground = deathknightBackground;
      break;
    case "Druid":
      classBackground = druidBackground;
      break;
    case "Hunter":
      classBackground = hunterBackground;
      break;
    case "Mage":
      classBackground = mageBackground;
      break;
    case "Paladin":
      classBackground = paladinBackground;
      break;
    case "Priest":
      classBackground = priestBackground;
      break;
    case "Rogue":
      classBackground = rogueBackground;
      break;
    case "Shaman":
      classBackground = shamanBackground;
      break;
    case "Warlock":
      classBackground = warlockBackground;
      break;
    case "Warrior":
      classBackground = warriorBackground;
      break;
  }

  useEffect(() => {
    document.body.style.backgroundImage = `
      linear-gradient(to bottom, transparent 500px, var(--color-content-dark-100) 950px),
      url(${classBackground})
    `;
    document.body.style.backgroundSize = "1900px 1000px, 1900px";
    document.body.style.backgroundPosition = "center top, center -500px";
    document.body.style.backgroundRepeat = "no-repeat, no-repeat";
    document.body.style.backgroundAttachment = "scroll, scroll";

    return () => {
      document.body.style.backgroundImage = "";
      document.body.style.backgroundSize = "";
      document.body.style.backgroundPosition = "";
      document.body.style.backgroundRepeat = "";
      document.body.style.backgroundAttachment = "";
    };
  }, [classBackground]);

  return (
    <div style={{ position: "relative" }}>
      <div
        style={{
          position: "absolute",
          top: "900px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "1900px",
          bottom: 0,
          backgroundColor: "var(--color-content-dark-100)",
          zIndex: -1,
        }}
      />
      {children}
    </div>
  );
}
