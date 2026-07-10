import logoIcon from "~/assets/armory-bg/WoTLK-Classic.png";
import logo from "~/assets/armory-bg/logo2.png";
import { Outlet, NavLink, useLocation } from "react-router";
import { getSession } from "~/server/sessions";
import type { Route } from "./+types/layout";
import searchIcon from "~/assets/other/search-icon-2044x2048-psdrpqwp.png";
import { CustomNavLink, IconNavLink } from "./custom-navlink";
import discord from "~/assets/other/discord.256x256.png";
import youtube from "~/assets/other/youtube-icon.png";
import reddit from "~/assets/other/reddit.256x256.png";
import { FollowUsIcon } from "./follow-us-icon";
import backgroundImg from "~/assets/background/bg2.jpg";
import { useEffect } from "react";
import type { ReactNode } from "react";

export async function loader({ request }: Route.LoaderArgs) {
  const session = await getSession(request.headers.get("Cookie"));
  const userId = session.get("userId");

  if (!userId) {
    return { user: null };
  }

  const response = await fetch(`http://127.0.0.1:8000/user/${userId}`);

  if (!response.ok) return { user: null };
  const user = await response.json();

  return { user };
}

type HomeBackgroundProps = {
  children: ReactNode;
};

function HomeBackground({ children }: HomeBackgroundProps) {
  useEffect(() => {
    document.body.style.backgroundImage = `
      linear-gradient(to bottom, transparent 500px, var(--color-content-dark-100) 1000px),
      url(${backgroundImg})
    `;
    document.body.style.backgroundSize = "1900px 1000px, 1900px";
    document.body.style.backgroundPosition = "center top, center -100px";
    document.body.style.backgroundRepeat = "no-repeat, no-repeat";
    document.body.style.backgroundAttachment = "scroll, scroll";

    return () => {
      document.body.style.backgroundImage = "";
      document.body.style.backgroundSize = "";
      document.body.style.backgroundPosition = "";
      document.body.style.backgroundRepeat = "";
      document.body.style.backgroundAttachment = "";
    };
  }, []);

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

export function Ladder(props: { userId?: number }) {
  return (
    <div className="flex items-center gap-1">
      <CustomNavLink to="/">Home</CustomNavLink>
      {props.userId ? (
        <CustomNavLink to="/logout">Log out</CustomNavLink>
      ) : (
        <CustomNavLink to="/login">Log in</CustomNavLink>
      )}
      <CustomNavLink to="/leaderboards/2v2" end>
        Arena 2v2
      </CustomNavLink>
      <CustomNavLink to="/leaderboards/3v3" end>
        Arena 3v3
      </CustomNavLink>
      <CustomNavLink to="/leaderboards/5v5" end>
        Arena 5v5
      </CustomNavLink>
    </div>
  );
}

export function SearchBox() {
  return (
    <div className="flex relative w-[300px] rounded-[8px] bg-white/5 text-article-name text-[14px]">
      <input
        className="w-full pl-3 pr-7"
        placeholder="Search characters, items, and more…"
      />
      <img
        className="w-4 h-4 absolute right-2 top-1/2 -translate-y-1/2"
        src={searchIcon}
        alt="Search Icon"
      />
    </div>
  );
}

export default function Layout(props: Route.ComponentProps) {
  const { user } = props.loaderData;
  const location = useLocation();
  const isArmory = location.pathname.startsWith("/armory");
  return (
    <>
      {/*#19110b*/}
      <header className="sticky top-3 bg-[#231911]/98 max-w-[1800px] h-[72px] mx-auto rounded-[8px] z-20 flex items-center justify-between overflow-hidden">
        <div className="flex items-center self-stretch shrink-0">
          <div className="flex items-center self-stretch bg-[#111111]/80 px-4">
            <IconNavLink to="/">
              <img src={logo} alt="WoTLK" className="h-18 w-40" />
            </IconNavLink>
          </div>
          <img src={logoIcon} alt="WoTLK Icon" className="h-10 w-auto px-3" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2">
          <Ladder userId={user?.id} />
        </div>
        <div className="flex items-center gap-4 shrink-0 pr-6">
          <SearchBox />
          <CustomNavLink to="/registration" end>
            Create Account
          </CustomNavLink>
        </div>
      </header>
      {isArmory ? (
        <Outlet />
      ) : (
        <HomeBackground>
          <Outlet />
        </HomeBackground>
      )}
      <footer className="w-[1900px] bg-content-dark-50 mx-auto">
        <div className="flex p-5 justify-center items-center gap-2 mb-2 bg-[#3d2f2f6b] border border-t-[#9090904c] border-b-[#9090904c] border-l-0 border-r-0">
          <p className="uppercase text-white font-bold">Follow us</p>
          <FollowUsIcon
            url="https://discord.com/"
            src={discord}
            alt="Discord"
          />
          <FollowUsIcon
            url="https://youtube.com/"
            src={youtube}
            alt="Youtube"
          />
          <FollowUsIcon url="https://reddit.com/" src={reddit} alt="Reddit" />
        </div>
        <div className="p-4 flex text-[#9f9f9f] text-[14px]">
          <div className="flex-col justify-center mx-auto">
            <ul className="flex gap-3">
              <li>
                <div>About</div>
              </li>
              <li>
                <div>Contact us</div>
              </li>
              <li>
                <div>Support</div>
              </li>
            </ul>
            <div className="flex justify-center text-[13px]">
              ©2025 Arena-Pass
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
