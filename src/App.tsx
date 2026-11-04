import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import { css } from "../styled-system/css";
import "../styled-system/styles.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section
        className={css({
          display: "flex",
          flexDirection: "column",
          gap: "25px",
          placeContent: "center",
          placeItems: "center",
          flexGrow: 1,
          lgDown: {
            padding: "32px 20px 24px",
            gap: "18px",
          },
        })}
      >
        <div className={css({ position: "relative" })}>
          <img
            src={heroImg}
            className={css({
              insetInline: 0,
              margin: "0 auto",
              width: "170px",
              zIndex: 0,
              position: "relative",
            })}
            width="170"
            height="179"
            alt=""
          />
          <img
            src={reactLogo}
            className={css({
              insetInline: 0,
              margin: "0 auto",
              position: "absolute",
              zIndex: 1,
              top: "34px",
              height: "28px",
              transform:
                "perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg) scale(1.4)",
            })}
            alt="React logo"
          />
          <img
            src={viteLogo}
            className={css({
              insetInline: 0,
              margin: "0 auto",
              position: "absolute",
              zIndex: 0,
              top: "107px",
              height: "26px",
              width: "auto",
              transform:
                "perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg) scale(0.8)",
            })}
            alt="Vite logo"
          />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className={css({
            fontSize: "16px",
            padding: "5px 10px",
            borderRadius: "5px",
            color: "var(--accent)",
            background: "var(--accent-bg)",
            border: "2px solid transparent",
            transition: "border-color 0.3s",
            marginBottom: "24px",
            _hover: {
              borderColor: "var(--accent-border)",
            },
            _focusVisible: {
              outline: "2px solid var(--accent-border)",
              outlineOffset: "2px",
            },
          })}
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div
        className={css({
          position: "relative",
          width: "100%",
          _before: {
            content: '""',
            position: "absolute",
            top: "-4.5px",
            border: "5px solid transparent",
            left: "0",
            borderLeftColor: "var(--border)",
          },
          _after: {
            content: '""',
            position: "absolute",
            top: "-4.5px",
            border: "5px solid transparent",
            right: "0",
            borderRightColor: "var(--border)",
          },
        })}
      ></div>

      <section
        className={css({
          display: "flex",
          borderTop: "1px solid var(--border)",
          textAlign: "left",
          lgDown: {
            flexDirection: "column",
            textAlign: "center",
          },
        })}
      >
        <div
          className={css({
            flex: "1 1 0",
            padding: "32px",
            borderRight: "1px solid var(--border)",
            lgDown: {
              borderRight: "none",
              borderBottom: "1px solid var(--border)",
              padding: "24px 20px",
            },
          })}
        >
          <svg
            className={css({
              marginBottom: "16px",
              width: "22px",
              height: "22px",
            })}
            role="presentation"
            aria-hidden="true"
          >
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul
            className={css({
              listStyle: "none",
              padding: 0,
              display: "flex",
              gap: "8px",
              margin: "32px 0 0",
            })}
          >
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img
                  className={css({ height: "18px" })}
                  src={viteLogo}
                  alt=""
                />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img
                  className={css({ height: "18px", width: "18px" })}
                  src={reactLogo}
                  alt=""
                />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div
          className={css({
            flex: "1 1 0",
            padding: "32px",
            lgDown: { padding: "24px 20px" },
          })}
        >
          <svg
            className={css({ height: "18px" })}
            role="presentation"
            aria-hidden="true"
          >
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className={css({ height: "18px", width: "18px" })}
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className={css({ height: "18px", width: "18px" })}
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className={css({ height: "18px", width: "18px" })}
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className={css({ height: "18px", width: "18px" })}
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section
        className={css({
          height: "88px",
          borderTop: "1px solid var(--border)",
          lgDown: {
            height: "48px",
          },
        })}
      ></section>
    </>
  );
}

export default App;
