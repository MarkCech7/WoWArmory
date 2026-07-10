import type { Route } from "./+types/leaderboards";
import { redirect, NavLink } from "react-router";
import { CharRace, Faction, RaceGenderClass } from "~/components/race";
import { Class, NameColor } from "~/components/class";
import { Spec } from "~/components/specialization";
import { LadderRankIcon } from "~/components/arena-cutoffs";
import { SearchBox } from "./home";
import type { ReactNode } from "react";
import { Tooltip } from "radix-ui";

type ArenaPlayer = {
  guid: number;
  name: string;
  rating: number;
  bracket: number;
  rank: number;
  race: number;
  class: number;
  class_name: string;
  gender: number;
  season_wins: number;
  season_games: number;
  spec: number | null;
  title: string;
  total_count: number;
  realm_name: string;
};

export async function loader({ params, request }: Route.LoaderArgs) {
  let ladderType: number;
  let pageParam = new URL(request.url).searchParams.get("page") || "1";
  let page = parseInt(pageParam);
  let limit = 20;
  let offset = (page - 1) * limit;

  if (params.type === "2v2") {
    ladderType = 0;
  } else if (params.type === "3v3") {
    ladderType = 1;
  } else {
    ladderType = 2;
  }

  const response = await fetch(
    `http://127.0.0.1:8000/arenaladder/${ladderType}?limit=${limit}&offset=${offset}`,
  );

  const ladder = await response.json();
  let totalPlayers = ladder.length > 0 ? ladder[0].total_count : 0;
  let totalPages = Math.ceil(totalPlayers / limit);

  return { ladder, totalPages, page };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Arena Ladder" },
    { name: "description", content: "Arena Ladder" },
  ];
}

function Pagination(props: {
  page: number;
  totalPages: number;
  type?: string;
}) {
  return (
    <div className="flex gap-0.5">
      {props.page > 1 ? (
        <NavLink
          to={`/leaderboards/${props.type}?page=${props.page - 1}`}
          className="bg-[var(--color-content)] text-[var(--color-rating)] rounded px-2 py-1 text-sm hover:bg-[var(--color-content-hover)]"
        >
          Previous Page
        </NavLink>
      ) : (
        <span className="bg-[var(--color-content)] text-pagination-disabled rounded px-2 py-1 text-sm cursor-not-allowed">
          Previous Page
        </span>
      )}
      {props.page < props.totalPages ? (
        <NavLink
          to={`/leaderboards/${props.type}?page=${props.page + 1}`}
          className="bg-[var(--color-content)] text-[var(--color-rating)] rounded px-2 py-1 text-sm hover:bg-[var(--color-content-hover)]"
        >
          Next Page
        </NavLink>
      ) : (
        <span className="bg-[var(--color-content)] text-pagination-disabled rounded px-2 py-1 text-sm cursor-not-allowed">
          Next Page
        </span>
      )}
    </div>
  );
}

function HeaderCell(props: { children: ReactNode; width?: string }) {
  return (
    <th
      className="text-article-name bg-black/20 not-first:border-l border-white/25 p-1.5 border-b"
      style={{ width: props.width }}
    >
      {props.children}
    </th>
  );
}

function TableCell(props: { children: ReactNode }) {
  return <td className="p-1.5 border-b border-white/25">{props.children}</td>;
}

export default function Leaderboard(props: Route.ComponentProps) {
  let { page, totalPages } = props.loaderData;
  return (
    <div className="flex flex-col max-w-[1500px] mx-auto gap-0.5 pt-5 pl-10 pr-10">
      <div className="w-auto p-15 text-article-name h-68">
        <div className="w-[580px]">
          <h1 className="font-bold text-5xl">
            {props.params.type} Arena Leaderboard
          </h1>
          <div className="text-lg mt-5">
            <p>
              Elite heroes of the Alliance and the Horde fight for glory in
              Arenas. The top players of both factions are immortalized here.
            </p>
          </div>
        </div>
      </div>
      <div className="overflow-hidden">
        <table className="table-fixed w-full">
          <thead className="bg-content-dark-50/85">
            <tr>
              <HeaderCell width="10%">Rank</HeaderCell>
              <HeaderCell width="23%">
                <div className="pl-4 text-left">Player</div>
              </HeaderCell>
              <HeaderCell width="10%">Specialization</HeaderCell>
              <HeaderCell width="10%">Faction</HeaderCell>
              <HeaderCell width="17%">Realm</HeaderCell>
              <HeaderCell width="10%">Rating</HeaderCell>
              <HeaderCell width="10%">Wins</HeaderCell>
              <HeaderCell width="10%">Losses</HeaderCell>
            </tr>
          </thead>
          <tbody>
            {props.loaderData.ladder.map(
              (player: ArenaPlayer, index: number) => (
                <tr
                  key={index}
                  className={`group hover:brightness-115 hover:bg-content-hover ${
                    index % 2 === 1
                      ? "bg-content-dark-150/75"
                      : "bg-content-dark-50/75"
                  }`}
                >
                  <TableCell>
                    <div className="text-center font-medium text-rating">
                      {player.rank}
                    </div>
                  </TableCell>
                  <TableCell>
                    <NameColor class={player.class_name}>
                      <div className="pl-4 flex content-center">
                        <a
                          href={`/armory/${player.name.toLowerCase()}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 group-hover:text-white/85"
                        >
                          <RaceGenderClass
                            raceId={player.race}
                            gender={player.gender}
                            classId={player.class}
                            guid={player.guid}
                          />
                          <span>{player.name}</span>
                        </a>
                      </div>
                    </NameColor>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-center">
                      {/*<CharRace raceId={player.race} gender={player.gender} />
                      <Class class={player.class_name} />*/}
                      <Spec specId={Number(player.spec)} />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-center">
                      <Faction raceId={player.race} />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-rating font-medium flex justify-center group-hover:text-white/85">
                      {player.realm_name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <LadderRankIcon title={player.title}>
                      <div className="font-medium">{player.rating}</div>
                    </LadderRankIcon>
                  </TableCell>
                  <TableCell>
                    <div className="text-wins text-center">
                      {player.season_wins}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-losses text-center">
                      {player.season_games - player.season_wins}
                    </div>
                  </TableCell>
                </tr>
              ),
            )}
          </tbody>
        </table>
        <div className="flex justify-end w-full pt-2 pb-2">
          <Pagination
            page={page}
            totalPages={totalPages}
            type={props.params.type}
          />
        </div>
      </div>
    </div>
  );
}
