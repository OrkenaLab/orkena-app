import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Joyride, { ACTIONS, EVENTS, STATUS } from "react-joyride";
import { TOUR_STEPS } from "./steps";
import { track } from "@/lib/analytics";

const STEPS = TOUR_STEPS.map((s) => ({ ...s, disableBeacon: true }));
export const TOUR_KEY = "dsa200_toured";

function Tooltip({ index, size, step, backProps, primaryProps, skipProps, closeProps, isLastStep, tooltipProps }) {
  return (
    <div {...tooltipProps} className="relative w-[360px] max-w-[calc(100vw-32px)] rounded-[18px] border border-[#5a3a1c] bg-[linear-gradient(145deg,#3a2210,#1c1511_55%)] p-[22px] font-sans text-ink shadow-[0_0_0_1px_#000,0_24px_70px_rgba(0,0,0,.85)]">
      <button {...closeProps} aria-label="Close tour" className="absolute top-2.5 right-3 border-0 bg-transparent text-[22px] leading-none text-mut hover:text-ink">×</button>
      <div className="mb-2 text-[11.5px] font-bold tracking-[.09em] text-acc uppercase">Step {index + 1} of {size}</div>
      {step.title && <h4 className="mb-2 text-lg font-semibold tracking-[-.01em]">{step.title}</h4>}
      <p className="mb-4 text-[14.5px] leading-[1.55] text-[#efe6da]">{step.content}</p>
      <div className="mb-4 h-1 overflow-hidden rounded-sm bg-track"><i className="block h-full bg-linear-to-r from-[#ff6a00] to-[#ffb347]" style={{ width: `${((index + 1) / size) * 100}%` }} /></div>
      <div className="flex items-center justify-between text-sm font-semibold">
        {!isLastStep ? <button {...skipProps} className="border-0 bg-transparent px-1 py-2 text-mut hover:text-ink">Skip tour</button> : <span />}
        <div className="flex gap-2">
          {index > 0 && <button {...backProps} className="rounded-[9px] border border-line bg-transparent px-3.5 py-2 text-ink hover:border-acc hover:text-acc">Back</button>}
          <button {...primaryProps} className="rounded-[9px] border-0 bg-linear-to-br from-[#ff7a10] to-[#ffa94d] px-[18px] py-[9px] text-[#1a120b]">{isLastStep ? "Finish" : "Next"}</button>
        </div>
      </div>
    </div>
  );
}

// Multi-page tour: when a step lives on another route we navigate first, then wait for its target to mount.
export default function AppTour({ run, onClose }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const timer = useRef(null);

  const goTo = (i) => {
    const route = TOUR_STEPS[i].route;
    clearTimeout(timer.current);
    if (route !== pathname) {
      setWaiting(true);
      navigate(route);
      timer.current = setTimeout(() => setWaiting(false), 450);
    }
    setIndex(i);
  };

  useEffect(() => { if (run) { goTo(0); track("tour_started"); } return () => clearTimeout(timer.current); }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  const finish = () => {
    track("tour_ended", { at_step: index + 1, total: TOUR_STEPS.length });
    try { localStorage.setItem(TOUR_KEY, "1"); } catch (e) {}
    setIndex(0);
    onClose();
  };

  const handle = ({ action, index: i, status, type }) => {
    if (status === STATUS.FINISHED || status === STATUS.SKIPPED || action === ACTIONS.CLOSE) return finish();
    if (type === EVENTS.STEP_AFTER || type === EVENTS.TARGET_NOT_FOUND) {
      const next = i + (action === ACTIONS.PREV ? -1 : 1);
      if (next < 0) return;
      if (next >= TOUR_STEPS.length) return finish();
      goTo(next);
    }
  };

  return (
    <Joyride
      steps={STEPS}
      run={run && !waiting}
      stepIndex={index}
      continuous
      showSkipButton
      disableOverlayClose
      disableScrollParentFix
      scrollOffset={160}
      spotlightPadding={8}
      tooltipComponent={Tooltip}
      callback={handle}
      floaterProps={{ disableAnimation: true, options: { preventOverflow: { boundariesElement: "viewport", padding: 16 }, flip: { padding: 16 } } }}
      styles={{ options: { zIndex: 10000, overlayColor: "rgba(8,5,3,.78)", arrowColor: "#1c1511" }, spotlight: { borderRadius: 14 } }}
    />
  );
}
