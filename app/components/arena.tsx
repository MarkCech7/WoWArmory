import { useEffect, useRef, useState } from "react";
import { RankColor, ArmoryRankIcon } from "~/components/arena-cutoffs";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

export interface ArenaBracket {
  personal_rating: number;
  bracket_id: number;
  rank: number;
  season_games: number;
  season_wins: number;
  week_wins: number;
  week_games: number;
  season_best_rating: number;
  bracket_name: string;
  win_loss_rate: string;
  computed_rank: number;
  eligible_title: string;
  rating_history?: { rating: number; timestamp: string }[];
}

export interface BannerInfo {
  banner: string;
  bannerColor: string;
  border: string | null;
  borderColor: string | null;
  rankColor: string;
  emblem: string;
  emblemColor: string;
}

//logic taken from game client function ArenaUtil.Lua ArenaUtilGetArenaBannerInfo(rating, rank)
function GetArenaBannerInfo(props: {
  rating: number;
  rank: number;
}): BannerInfo {
  const { rating, rank } = props;
  const bannerBase = "/app/assets/armory-assets/arena-team-assets";
  const emblemBase = "/app/assets/armory-assets/arena-team-assets/icons";

  let banner: string;
  let bannerColor: string;
  let border: string | null;
  let borderColor: string | null;
  let rankColor: string;

  if (rank === 1) {
    border = `${bannerBase}/PVP-Banner-5-Border-5.png`;
    borderColor = "rgb(184, 84, 8)";
    banner = `${bannerBase}/PVP-Banner-5.png`;
    bannerColor = "rgb(112, 64, 0)";
    rankColor = "rgb(255, 179, 43)";
  } else if (rank <= 100) {
    border = `${bannerBase}/PVP-Banner-3-Border-5.png`;
    borderColor = "rgb(153, 64, 217)";
    banner = `${bannerBase}/PVP-Banner-3.png`;
    bannerColor = "rgb(51, 31, 181)";
    rankColor = "rgb(201, 135, 247)";
  } else if (rank <= 2500) {
    border = `${bannerBase}/PVP-Banner-3-Border-5.png`;
    borderColor = "rgb(20, 122, 171)";
    banner = `${bannerBase}/PVP-Banner-3.png`;
    bannerColor = "rgb(23, 61, 140)";
    rankColor = "rgb(61, 194, 255)";
  } else if (rank <= 5000) {
    border = `${bannerBase}/PVP-Banner-2-Border-5.png`;
    borderColor = "rgb(117, 105, 79)";
    banner = `${bannerBase}/PVP-Banner-2.png`;
    bannerColor = "rgb(158, 161, 184)";
    rankColor = "rgb(255, 255, 255)";
  } else {
    border = null;
    borderColor = null;
    banner = `${bannerBase}/PVP-Banner-2.png`;
    bannerColor = "rgb(56, 59, 84)";
    rankColor = "rgb(255, 255, 255)";
  }

  let emblem: string;
  let emblemColor: string;

  if (rank === 1) {
    emblem = `${emblemBase}/PVP-Banner-Classic-10.png`;
    emblemColor = "rgb(255, 240, 64)";
  } else if (rating >= 2700) {
    emblem = `${emblemBase}/PVP-Banner-Classic-9.png`;
    emblemColor = "rgb(242, 196, 41)";
  } else if (rating >= 2400) {
    emblem = `${emblemBase}/PVP-Banner-Classic-8.png`;
    emblemColor = "rgb(222, 222, 222)";
  } else if (rating >= 2200) {
    emblem = `${emblemBase}/PVP-Banner-Classic-7.png`;
    emblemColor = "rgb(240, 145, 43)";
  } else if (rating >= 2000) {
    emblem = `${emblemBase}/PVP-Banner-Classic-6.png`;
    emblemColor = "rgb(255, 222, 0)";
  } else if (rating >= 1750) {
    emblem = `${emblemBase}/PVP-Banner-Classic-5.png`;
    emblemColor = "rgb(222, 222, 222)";
  } else if (rating >= 1550) {
    emblem = `${emblemBase}/PVP-Banner-Classic-4.png`;
    emblemColor = "rgb(112, 56, 0)";
  } else if (rating >= 1000) {
    emblem = `${emblemBase}/PVP-Banner-Classic-3.png`;
    emblemColor = "rgb(94, 61, 0)";
  } else if (rating >= 500) {
    emblem = `${emblemBase}/PVP-Banner-Classic-2.png`;
    emblemColor = "rgb(255, 158, 23)";
  } else {
    emblem = `${emblemBase}/PVP-Banner-Classic-1.png`;
    emblemColor = "rgb(209, 209, 209)";
  }

  return {
    banner,
    bannerColor,
    border,
    borderColor,
    rankColor,
    emblem,
    emblemColor,
  };
}

export function ArenaBanner(props: { rating: number; rank: number }) {
  const info = GetArenaBannerInfo({ rating: props.rating, rank: props.rank });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const SCALE = 2;
  const W = 76;
  const H = Math.round(W * 1.8);
  const EMBLEM_SIZE = 34;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    function parseRgb(color: string) {
      const m = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
      if (m) return { r: +m[1], g: +m[2], b: +m[3] };
      return { r: 255, g: 255, b: 255 };
    }

    function drawTinted(
      img: HTMLImageElement,
      x: number,
      y: number,
      w: number,
      h: number,
      color: string,
      transparentBlack: boolean = false,
    ) {
      if (!ctx) return;
      const off = document.createElement("canvas");
      off.width = Math.round(w * SCALE);
      off.height = Math.round(h * SCALE);
      const oc = off.getContext("2d")!;
      oc.imageSmoothingEnabled = false;
      oc.drawImage(img, 0, 0, off.width, off.height);

      const imageData = oc.getImageData(0, 0, off.width, off.height);
      const d = imageData.data;
      const { r, g, b } = parseRgb(color);

      for (let i = 0; i < d.length; i += 4) {
        const origR = d[i];
        const origG = d[i + 1];
        const origB = d[i + 2];

        d[i] = Math.round((origR / 255) * r);
        d[i + 1] = Math.round((origG / 255) * g);
        d[i + 2] = Math.round((origB / 255) * b);

        if (transparentBlack) {
          const brightness =
            (origR * 0.299 + origG * 0.587 + origB * 0.114) / 255;
          d[i + 3] = Math.round(brightness * 255);
        }
      }

      oc.putImageData(imageData, 0, 0);
      ctx.drawImage(off, x * SCALE, y * SCALE, w * SCALE, h * SCALE);
    }

    function loadImage(src: string): Promise<HTMLImageElement> {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
    }

    async function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);

      const bannerImg = await loadImage(info.banner);
      drawTinted(bannerImg, 0, 0, W, H, info.bannerColor, true);

      if (info.border && info.borderColor) {
        const borderImg = await loadImage(info.border);
        drawTinted(borderImg, 0, 0, W, H, info.borderColor, false);
      }

      const emblemImg = await loadImage(info.emblem);
      const ex = (W - EMBLEM_SIZE) / 2 - 9;
      const ey = (H - EMBLEM_SIZE) / 2 - 26;
      drawTinted(
        emblemImg,
        ex,
        ey,
        EMBLEM_SIZE,
        EMBLEM_SIZE,
        info.emblemColor,
        false,
      );
    }

    draw();
  }, [
    info.banner,
    info.border,
    info.emblem,
    info.bannerColor,
    info.borderColor,
    info.emblemColor,
  ]);

  return (
    <canvas
      ref={canvasRef}
      width={W * SCALE}
      height={H * SCALE}
      style={{ width: `${W}px`, height: `${H}px`, imageRendering: "auto" }}
    />
  );
}

function ArenaBracketSection({ bracket }: { bracket: ArenaBracket }) {
  const losses = bracket.season_games - bracket.season_wins;
  const weekLosses = bracket.week_games - bracket.week_wins;
  const displayRank = bracket.rank === 0 ? bracket.computed_rank : bracket.rank;
  const isEligible =
    bracket.eligible_title === "No Title"
      ? "Unranked"
      : bracket.eligible_title + " Eligible";

  return (
    <div className="bg-armory-stat-section rounded-md p-6 flex flex-col gap-3 w-70 text-armory-stat-name">
      <div className="font-bold text-white text-armory-section-title">
        {bracket.bracket_name}
      </div>
      {/*<div className="flex flex-row gap-3">*/}
      <ArenaBanner rating={bracket.personal_rating} rank={displayRank} />
      {/* <div className="flex flex-col justify-start gap-1 text-[13px] flex-1 items-end">
          <div className="flex flex-col items-end">
            <span className="text-white text-[12px]">Season Best Rating</span>
            <span className="text-armory-stat-name">
              {bracket.season_best_rating}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-white text-[12px]">Weekly Best Rating</span>
            <span className="text-armory-stat-name">
              {bracket.season_best_rating}
            </span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-white text-[12px]">Weekly Score</span>
            <span className="flex gap-1">
              <span className="text-wins">{bracket.week_wins}</span>
              <span className="text-white">-</span>
              <span className="text-losses">{weekLosses}</span>
            </span>
          </div>
        </div>
      </div>*/}
      <div className="flex flex-col gap-2 -mt-6">
        <div>
          <RankColor title={bracket.eligible_title}>
            <div className="font-bold text-[19px]">
              {bracket.personal_rating}{" "}
              <span className="text-[13px] font-normal">(#{displayRank})</span>
            </div>
          </RankColor>
          <div className="text-[13px] text-armory-stat-name font-normal">
            Current Rating
          </div>
        </div>
        <div className="flex items-center justify-between text-[13px]">
          <div className="flex flex-row gap-2">
            <span className="flex gap-1">
              <span className="text-wins">{bracket.season_wins}</span>
              <span className="text-white">-</span>
              <span className="text-losses">{losses}</span>
            </span>
            <span>({bracket.win_loss_rate})</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pt-3 flex gap-2">
        <div className="flex flex-row">
          <ArmoryRankIcon title={bracket.eligible_title}>
            <span className="text-armory-stat-name text-[13px] flex-row">
              {isEligible}
            </span>
          </ArmoryRankIcon>
        </div>
      </div>
    </div>
  );
}

export function ArenaStats({ brackets }: { brackets: ArenaBracket[] }) {
  if (!brackets || brackets.length === 0) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-6">
        {brackets.map((bracket) => (
          <ArenaBracketSection key={bracket.bracket_id} bracket={bracket} />
        ))}
      </div>
      <ArenaRatingChart brackets={brackets} />
    </div>
  );
}

function ArenaRatingChart({ brackets }: { brackets: ArenaBracket[] }) {
  const BRACKET_COLORS: Record<number, string> = {
    0: "#ef4444",
    1: "#eab308",
    2: "#06b6d4",
  };

  const [hiddenBrackets, setHiddenBrackets] = useState<Set<number>>(new Set());

  const toggleBracket = (bracketId: number) => {
    setHiddenBrackets((prev) => {
      const next = new Set(prev);
      if (next.has(bracketId)) {
        next.delete(bracketId);
      } else {
        next.add(bracketId);
      }
      return next;
    });
  };

  const allTimestamps = Array.from(
    new Set(
      brackets.flatMap((b) =>
        (b.rating_history ?? []).map((h: any) => h.timestamp),
      ),
    ),
  ).sort();

  const uniqueDays = Array.from(
    new Set(allTimestamps.map((ts) => ts.split("T")[0])),
  ).sort();

  const tickDays = uniqueDays.filter((_, i) => i % 2 === 0);
  const ticks = tickDays.map((day) => `${day}T12:00:00`);

  const weekTicks = uniqueDays
    .filter((day) => new Date(day).getDay() === 3)
    .map((day) => `${day}T12:00:00`);

  const lastTimestamp = allTimestamps[allTimestamps.length - 1];

  const firstNonZeroTimestamp = allTimestamps.find((ts) =>
    brackets.some((b) =>
      (b.rating_history ?? []).find(
        (h: any) => h.timestamp === ts && h.rating > 0,
      ),
    ),
  );

  const filteredTimestamps = firstNonZeroTimestamp
    ? allTimestamps.filter((ts) => ts >= firstNonZeroTimestamp)
    : allTimestamps;

  const data = filteredTimestamps.map((ts) => {
    const point: Record<string, any> = { timestamp: ts };
    brackets.forEach((b) => {
      const found = (b.rating_history ?? []).find(
        (h: any) => h.timestamp === ts,
      );
      if (found) {
        point[`bracket_${b.bracket_id}`] = found.rating;
      }
    });
    return point;
  });

  const formatDate = (ts: string) => {
    const d = new Date(ts);
    return `${d.toLocaleString("en", { month: "short" })} ${d.getDate()}`;
  };

  return (
    <div className="w-full bg-armory-stat-section rounded-md p-4">
      <div className="flex gap-4 mb-3 px-2 justify-center">
        {brackets.map((b) => {
          const hidden = hiddenBrackets.has(b.bracket_id);
          return (
            <div
              key={b.bracket_id}
              className="flex items-center gap-1.5 cursor-pointer select-none"
              onClick={() => toggleBracket(b.bracket_id)}
            >
              <div
                className="w-2 h-2 rounded-full transition-opacity"
                style={{
                  backgroundColor: BRACKET_COLORS[b.bracket_id],
                  opacity: hidden ? 0.3 : 1,
                }}
              />
              <span
                className="text-xs font-medium transition-opacity"
                style={{
                  color: BRACKET_COLORS[b.bracket_id],
                  opacity: hidden ? 0.3 : 1,
                }}
              >
                {b.bracket_name}
              </span>
            </div>
          );
        })}
      </div>
      <div style={{ width: "100%", height: "300px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray=""
              stroke="rgba(255,255,255,0.08)"
              vertical={false}
              horizontal={true}
            />
            {firstNonZeroTimestamp && (
              <ReferenceLine
                x={firstNonZeroTimestamp}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={1}
              />
            )}
            {weekTicks.map((tick) => (
              <ReferenceLine
                key={tick}
                x={tick}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={1}
              />
            ))}
            <ReferenceLine
              x={lastTimestamp}
              stroke="rgba(255,255,255,0.3)"
              strokeDasharray="4 4"
            />
            <XAxis
              dataKey="timestamp"
              tickFormatter={formatDate}
              tick={{ fill: "var(--color-armory-stat-name)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              ticks={ticks}
              type="category"
              domain={[firstNonZeroTimestamp ?? "auto", "auto"]}
              padding={{ left: 0, right: 20 }}
            />
            <YAxis
              tick={{ fill: "var(--color-armory-stat-name)", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              domain={[0, "auto"]}
              tickFormatter={(value) => (value === 0 ? "" : value)}
              width={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor:
                  "color-mix(in srgb, var(--color-tooltip-bg) 90%, transparent)",
                border:
                  "1px solid color-mix(in srgb, var(--color-white) 30%, transparent)",
                borderRadius: "4px",
                fontSize: "12px",
                color: "white",
              }}
              labelFormatter={(ts) => new Date(ts).toLocaleString()}
              formatter={(value: any, name: any) => {
                const bracketId = parseInt(name.replace("bracket_", ""));
                if (hiddenBrackets.has(bracketId)) return [null, null];
                const bracket = brackets.find(
                  (b) => b.bracket_id === bracketId,
                );
                return [value, bracket?.bracket_name ?? name];
              }}
            />
            {brackets.map((b) =>
              hiddenBrackets.has(b.bracket_id) ? null : (
                <Area
                  key={b.bracket_id}
                  type="monotone"
                  dataKey={`bracket_${b.bracket_id}`}
                  stroke={BRACKET_COLORS[b.bracket_id]}
                  strokeWidth={2}
                  fill={BRACKET_COLORS[b.bracket_id]}
                  fillOpacity={0.1}
                  dot={false}
                  connectNulls
                />
              ),
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
