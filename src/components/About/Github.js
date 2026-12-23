import React from "react";
import GitHubCalendar from "react-github-calendar";
import { FiArrowUpRight } from "react-icons/fi";
import { Reveal, SplitText } from "../motion";

function Github() {
  return (
    <>
      <div className="section-head-row">
        <h2 className="section-title">
          <SplitText text="Days I" />{" "}
          <span className="accent-serif">
            <SplitText text="code" delay={0.1} />
          </span>
        </h2>
        <Reveal>
          <a
            href="https://github.com/mdAwesuddin"
            target="_blank"
            rel="noreferrer"
            className="link-arrow"
          >
            github.com/mdAwesuddin <FiArrowUpRight />
          </a>
        </Reveal>
      </div>
      <Reveal className="calendar-card">
        <GitHubCalendar
          username="mdAwesuddin"
          blockSize={14}
          blockMargin={5}
          blockRadius={3}
          fontSize={13}
          colorScheme="dark"
          theme={{
            dark: ["#1b1913", "#4a3a20", "#8a6a35", "#c4954f", "#f1c486"],
          }}
        />
      </Reveal>
    </>
  );
}

export default Github;
