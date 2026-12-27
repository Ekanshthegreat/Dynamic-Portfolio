import React from "react";
import { Link } from "react-router-dom";
import External from "../components/External";
export default function NodeAI() {
  return (
    <article className="page">
      <Link className="back" to="/#Projects">
        ← Selected work
      </Link>
      <p className="eyebrow">Systems project / TypeScript and ROS 2</p>
      <h1>
        NodeAI<span className="brand-dot">.</span>
      </h1>
      <p className="subtitle">Robot missions, navigation and replay.</p>
      <p className="page-intro">
        A Python service records robot missions in PostgreSQL. A worker claims a
        mission and sends it to a ROS 2 bridge. I also built a browser simulator
        for testing fleet behaviour independently.
      </p>
      <div className="actions">
        <External className="button" href="https://nodeai.vip/#/app">
          Open the simulator
        </External>
        <External
          className="text-link"
          href="https://github.com/Ekanshthegreat/NodeAI-rework"
        >
          View source on GitHub
        </External>
      </div>
      <img
        className="work-shot"
        src="/previews/nodeai.jpg"
        alt="Angled view of the simulated office patrol in Gazebo"
      />
      <div className="article-grid">
        <aside>
          <p className="eyebrow">Project notes</p>
          <a href="#nodeai-simulation">Local execution</a>
          <a href="#nodeai-ros">ROS navigation</a>
          <a href="#nodeai-checks">Verification</a>
          <a href="#nodeai-scope">Scope</a>
        </aside>
        <div className="prose">
          <section id="nodeai-simulation">
            <h2>Follow a mission through failure and recovery.</h2>
            <p>
              Supported commands compile into typed mission plans. Three
              simulated robots execute navigation, delivery, inspection,
              charging and docking tasks. A four-neighbour A* planner respects
              static obstacles and no-go regions.
            </p>
            <p>
              Blocking a robot exercises a bounded replacement policy. A
              replacement carrying out a delivery can visit the stopped robot
              for a simulated cargo handoff. Unavailable replacements or
              exhausted retries produce explicit failures.
            </p>
            <p>
              Mission replay reads captured frames and events, with seek and
              speed controls. Validated browser snapshots preserve the fleet
              between visits, and runs can be exported as JSON.
            </p>
          </section>
          <section id="nodeai-ros">
            <h2>A separate path for Nav2.</h2>
            <p>
              The ROS bridge sends actual NavigateToPose actions and subscribes
              to localization and battery telemetry. Single-pose commands and
              routes of up to 20 waypoints share one robot assignment. Later
              waypoint dispatches recheck readiness.
            </p>
            <p>
              Cancellation waits for the action's terminal result. Uncertain
              outcomes hold the assignment, and per-leg callback guards prevent
              stale feedback from changing a later waypoint. Nav2 owns robot
              planning and motion; the simulator's A* routes are not sent to
              hardware.
            </p>
          </section>
          <section id="nodeai-checks">
            <h2>Check the state transitions.</h2>
            <p>
              If the worker disappears after sending a command, the robot might
              still be moving. An expired lease marks the outcome unknown and
              blocks new dispatches until an operator reconciles it.
            </p>
            <p>
              I tested this by killing a worker after a WebSocket fixture
              received the command but before it replied. A replacement saw an
              idle robot and still held the next mission. The office patrol
              pictured above is a separate Open-RMF simulation.
            </p>
            <External
              className="text-link"
              href="https://nodeai.vip/#/recording"
            >
              Watch the recorded patrol
            </External>
          </section>
          <section id="nodeai-scope">
            <h2>Current boundaries.</h2>
            <p>
              Local robots are point agents on a static map. Fleet collision
              avoidance, dynamic traffic and physical pickup or docking
              protocols remain outside the simulator. The ROS path was validated
              against an action fixture; physical robots and a full Nav2
              deployment still need validation.
            </p>
            <External
              className="text-link"
              href="https://github.com/Ekanshthegreat/NodeAI-rework/blob/main/docs/ROS2.md"
            >
              ROS deployment guide
            </External>
          </section>
        </div>
      </div>
    </article>
  );
}
