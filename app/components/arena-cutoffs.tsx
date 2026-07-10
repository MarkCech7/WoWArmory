import type { ReactNode } from "react";
import seasonglad from "~/assets/ranks/seasonglad.png";
import gladiator from "~/assets/ranks/glad.png";
import duelist from "~/assets/ranks/duelist.png";
import rival from "~/assets/ranks/rival.png";
import challenger from "~/assets/ranks/challenger.png";
import unrated from "~/assets/ranks/combatant.png";

export function RankColor(props: { title: string; children: ReactNode }) {
  let rankColor = "";
  switch (props.title) {
    case "Rank 1":
      rankColor = "text-season-glad";
      break;
    case "Gladiator":
      rankColor = "text-gladiator";
      break;
    case "Duelist":
      rankColor = "text-duelist";
      break;
    case "Rival":
      rankColor = "text-rival";
      break;
    case "Challenger":
    case "No Title":
    default:
      rankColor = "text-white/75";
      break;
  }
  return <div className={`${rankColor}`}>{props.children}</div>;
}

export function LadderRankIcon(props: { title: string; children: ReactNode }) {
  let src = "";
  let alt = "";
  let rankColor = "";

  switch (props.title) {
    case "Rank 1":
      src = seasonglad;
      alt = "Season Gladiator";
      rankColor = "text-season-glad";
      break;
    case "Gladiator":
      src = gladiator;
      alt = "Gladiator";
      rankColor = "text-gladiator";
      break;
    case "Duelist":
      src = duelist;
      alt = "Duelist";
      rankColor = "text-duelist";
      break;
    case "Rival":
      src = rival;
      alt = "Rival";
      rankColor = "text-green-500";
      break;
    case "Challenger":
      src = challenger;
      alt = "Challenger";
      rankColor = "text-white/75";
      break;
    case "No Title":
      src = unrated;
      alt = "Unrated";
      rankColor = "text-white/60";
  }
  return (
    <div className="flex justify-center">
      <div className="flex items-center gap-1.5">
        <img className="w-7 h-7" src={src} alt={alt} />
        <div
          className={`rating w-9 shrink-0 ${rankColor} group-hover:saturate-105`}
        >
          {props.children}
        </div>
      </div>
    </div>
  );
}

export function ArmoryRankIcon(props: { title: string; children: ReactNode }) {
  let src = "";
  let alt = "";

  switch (props.title) {
    case "Rank 1":
      src = seasonglad;
      alt = "Season Gladiator";
      break;
    case "Gladiator":
      src = gladiator;
      alt = "Gladiator";
      break;
    case "Duelist":
      src = duelist;
      alt = "Duelist";
      break;
    case "Rival":
      src = rival;
      alt = "Rival";
      break;
    case "Challenger":
      src = challenger;
      alt = "Challenger";
      break;
    case "No Title":
      src = unrated;
      alt = "Unrated";
  }
  return (
    <div>
      <div className="flex flex-row items-center gap-2">
        <img className="w-10 h-10" src={src} alt={alt} />
        {props.children}
      </div>
    </div>
  );
}
