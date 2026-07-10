import type { Route } from "./+types/home";
import { NavLink, redirect } from "react-router";
import searchIcon from "~/assets/other/search-icon-2044x2048-psdrpqwp.png";
import pvpBackground1 from "~/assets/other/background-pvp-news1.jpg";
import hotfixesimg from "~/assets/other/gnome.jpg";
import arenaRoV from "~/assets/other/RoV.webp";
import ssoftheday from "~/assets/other/WoWScrnShot_040723_193841.jpg";
import featuredVideo from "~/assets/other/featured-video-thumb2.png";
import pvpBackground2 from "~/assets/other/Arena-world-of-warcraft-screen.webp";
import { getSession } from "~/server/sessions";

type Article = {
  id: number;
  name: string;
  image: string;
  text: string;
  created_at: string;
  updated_at: string;
};

function resolveImage(filename: string) {
  return `app/assets/other/${filename}`;
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Arena Ladder" },
    { name: "description", content: "Arena Ladder" },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  const userId = session.get("userId");

  const [userResponse, newsResponse] = await Promise.all([
    userId
      ? fetch(`http://127.0.0.1:8000/user/${userId}`)
      : Promise.resolve(null),
    fetch("http://127.0.0.1:8000/news/"),
  ]);

  const user = userResponse?.ok ? await userResponse.json() : null;
  const articles = newsResponse.ok ? await newsResponse.json() : [];

  const sorted = [...articles].sort(
    (a: Article, b: Article) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  return { user, articles: sorted };
}

export function Ladder(props: { userId?: number }) {
  return (
    <div className="flex gap-0.5">
      {props.userId ? (
        <NavLink className="link" to="/logout">
          Log out
        </NavLink>
      ) : (
        <NavLink className="link" to="/login">
          Log in
        </NavLink>
      )}
      <div className="link go-home text-center">Ladders</div>
      <NavLink className="link" to="/leaderboards/2v2" end>
        2v2
      </NavLink>
      <NavLink className="link" to="/leaderboards/3v3" end>
        3v3
      </NavLink>
      <NavLink className="link" to="/leaderboards/5v5" end>
        5v5
      </NavLink>
    </div>
  );
}

export function SearchBox() {
  return (
    <div className="flex search-input relative">
      <input
        className="w-full pl-3 pr-7"
        placeholder="Search characters, items, and more…"
      />
      <img
        className="w-4 h-4 absolute right-1 top-1/2 -translate-y-1/2"
        src={searchIcon}
        alt="Search Icon"
      />
    </div>
  );
}

function Article(props: {
  name: string;
  image: string;
  text: string;
  isLast?: string;
}) {
  return (
    <div>
      <div className="group text-[12px] flex overflow-hidden hover:bg-content-hover">
        <div
          className={`w-full border-t border-t-article-border flex pl-8 pt-8 pb-8 ${
            props.isLast ? "border-b border-b-article-border" : ""
          }`}
        >
          <div className="max-w-[1300px] h-[150px] flex gap-5">
            <div className="border border-[#541f09] w-[250px] shrink-0 flex group-hover:border-yellow-100">
              <img src={props.image} alt="Article image" />
            </div>
            <div className="flex flex-col justify-start max-w-[700px]">
              <h3 className="text-article-name text-lg font-bold flex pb-1 group-hover:text-white">
                {props.name}
              </h3>
              <div className="max-h-[120px] overflow-hidden break-words group-hover:text-article-name">
                <p>{props.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadlineArticle(props: { name: string; image: string; text: string }) {
  return (
    <div className="group relative w-[950px] h-[520px] shrink-0 border border-[#541f09] hover:border-amber-300 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover"
        style={{ backgroundImage: `url(${props.image})` }}
      />
      <div
        className="absolute bottom-0 w-full h-1/3 bg-cover backdrop-blur-md"
        style={{
          backgroundImage: `url(${props.image})`,
          maskImage: "linear-gradient(to top, black, transparent)",
          WebkitMaskImage: "linear-gradient(to top, black, transparent)",
        }}
      />
      <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent opacity-100" />
      <div className="absolute bottom-0 w-full">
        <div className="flex flex-col p-5">
          <p className="text-gray-50 text-[12px]">{props.text}</p>
          <h3 className="text-article-name font-bold group-hover:text-amber-300">
            {props.name}
          </h3>
        </div>
      </div>
    </div>
  );
}

function ScreenshotOfTheDay(props: { image: string }) {
  return (
    <div className="group relative h-[250px] bg-cover overflow-hidden border border-[#541f09] hover:border-amber-300">
      <div
        className="absolute inset-0 bg-cover"
        style={{ backgroundImage: `url(${props.image})` }}
      >
        <div
          className="absolute inset-0 bg-cover backdrop-blur-md"
          style={{
            backgroundImage: `url(${props.image})`,
            maskImage: "linear-gradient(to top, black, transparent)",
            WebkitMaskImage: "linear-gradient(to top, black, transparent)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-100" />
          <div className="absolute bottom-0 w-full p-2">
            <p className="text-article-name text-[13px] uppercase group-hover:text-amber-300">
              Screenshot of the day
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedVideo(props: { image: string }) {
  return (
    <div className="h-[250px] overflow-hidden">
      <div className="group relative h-[250px] bg-cover overflow-hidden border border-[#541f09] hover:border-amber-300">
        <a href="https://www.youtube.com/watch?v=vNHzuaqysKI" target="_blank">
          <div
            className="absolute inset-0 bg-cover"
            style={{ backgroundImage: `url(${props.image})` }}
          >
            <div
              className="absolute inset-0 bg-cover backdrop-blur-md"
              style={{
                backgroundImage: `url(${props.image})`,
                maskImage: "linear-gradient(to top, black, transparent)",
                WebkitMaskImage: "linear-gradient(to top, black, transparent)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-100" />
              <div className="absolute bottom-0 w-full p-2">
                <p className="text-article-name text-[13px] uppercase group-hover:text-amber-300">
                  Featured videos
                </p>
              </div>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}

export default function Home(props: Route.ComponentProps) {
  const { user, articles } = props.loaderData;
  const [headline, ...rest] = articles;

  return (
    <div className="max-w-[1500px] mx-auto gap-0.5 pt-5 pl-10 pr-10">
      {user ? <p>Welcome {user.username}</p> : null}

      <div className="flex gap-5 mt-2 mb-5 items-center">
        {headline ? (
          <HeadlineArticle
            name={headline.name}
            image={resolveImage(headline.image)}
            text={headline.text}
          />
        ) : (
          <div className="w-[950px] h-[520px] bg-content-dark-50/75 shrink-0 border border-[#541f09] animate-pulse" />
        )}

        <div className="flex flex-col w-full h-fit gap-5">
          <ScreenshotOfTheDay image={ssoftheday} />
          <FeaturedVideo image={featuredVideo} />
        </div>
      </div>

      <div className="flex justify-between w-full"></div>
      <div className="text-white flex rounded-2xl overflow-hidden">
        <div className="w-[1500px] overflow-hidden pt-10 pb-14">
          {rest.map((article, index) => (
            <Article
              key={article.id}
              name={article.name}
              image={resolveImage(article.image)}
              text={article.text}
              isLast={index === rest.length - 1 ? "True" : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
