import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "T E T R I S" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="root">
        <div className="_3Lk6 bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#efcc19] [transform:scale(0.9)]">
          <div className="_1fjB">
            <div className="_2OLA">
              <div className="DOXx overflow-hidden">
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" style={{ width: "40px" }} />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="l _1xND bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-left overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" style={{ width: "40px" }} />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
                <span className="r _1cYd bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-black block float-right overflow-hidden" />
              </div>
              <h1 className="text-[30px] font-normal text-center top-[-12px]">T E T R I S</h1>
              <div className="nVeA right-[-70px]">
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
              </div>
              <div className="nVeA _395z right-auto">
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <em className="block float-left overflow-hidden w-[22px]" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <p className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                <div className="clear-both" />
                <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
              </div>
            </div>
            <div className="_2iZA">
              <div className="_2lJh bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#9ead86]">
                <div className="_6pVK">
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                  <p className="w-[220px]">
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                    <b className="border-2 border-solid border-site-import-border float-left" />
                  </p>
                </div>
                <div className="_20Jp overflow-hidden text-center block">
                  <div className="bg AFTs _3j_b overflow-hidden" />
                  <p className="left-0 tracking-[6px] leading-[1.4] w-full [font-family:initial] [text-shadow:rgba(255,255,255,0.35)_1px_1px_1px]">TETRIS</p>
                </div>
                <div className="_1deS right-[15px]">
                  <div>
                    <p className="clear-both leading-[47px] whitespace-nowrap">Max</p>
                    <div className="iHKP float-right text-[14px]">
                      <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                      <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                      <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                      <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                      <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                      <span className="bg _2hru float-left overflow-hidden w-[14px]" />
                    </div>
                  </div>
                  <p className="clear-both leading-[47px] whitespace-nowrap">Start Line</p>
                  <div className="iHKP float-right text-[14px]">
                    <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                    <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                    <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                    <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                    <span className="bg _2kln float-left overflow-hidden w-[14px]" />
                    <span className="bg _2hru float-left overflow-hidden w-[14px]" />
                  </div>
                  <p className="clear-both leading-[47px] whitespace-nowrap">Level</p>
                  <div className="iHKP float-right text-[14px]">
                    <span className="bg _2B-l float-left overflow-hidden w-[14px]" />
                  </div>
                  <p className="clear-both leading-[47px] whitespace-nowrap">Next</p>
                  <div className="_3Wmt">
                    <div className="float-right">
                      <b className="border-2 border-solid border-site-import-border float-left" />
                      <b className="border-2 border-solid border-site-import-border float-left" />
                      <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                      <b className="border-2 border-solid border-site-import-border float-left" />
                    </div>
                    <div className="float-right">
                      <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                      <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                      <b className="c border-2 border-solid border-site-import-border border-black! float-left" />
                      <b className="border-2 border-solid border-site-import-border float-left" />
                    </div>
                  </div>
                  <div className="_8hag">
                    <div className="bg EHci overflow-hidden" />
                    <div className="bg _37mu overflow-hidden" />
                    <div className="iHKP float-right text-[14px]">
                      <span className="bg _2B-l float-left overflow-hidden w-[14px]" />
                      <span className="bg _3_Z_ float-left overflow-hidden w-[14px]" />
                      <span className="bg hOfM float-left overflow-hidden w-[14px]" />
                      <span className="bg _2V1K float-left overflow-hidden w-[14px]" />
                      <span className="bg _2V1K float-left overflow-hidden w-[14px]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="J9SA" style={{ marginTop: "20px" }}>
            <div className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap [top:0px]" style={{ left: "374px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(0px,_63px)_scale(1,_2)]" />
              <span className="left-[102px] absolute top-[5px]">Rotation</span>
            </div>
            <div className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap" style={{ top: "180px", left: "374px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(0px,_-71px)_rotate(180deg)_scale(1,_2)]" />
              <span>Down</span>
            </div>
            <div className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap" style={{ top: "90px", left: "284px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(60px,_-12px)_rotate(270deg)_scale(1,_2)]" />
              <span>Left</span>
            </div>
            <div className="_1pg0 _2TvZ text-[#111111] leading-[1.6] text-center whitespace-nowrap" style={{ top: "90px", left: "464px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <em className="border-solid border-8 block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(17,17,17)] [border-image:none] [transform:translate(-60px,_-12px)_rotate(90deg)_scale(1,_2)]" />
              <span>Right</span>
            </div>
            <div className="_1pg0 p4fG text-[#111111] leading-[1.6] text-center whitespace-nowrap" style={{ top: "100px", left: "52px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-site-import-primary" />
              <span>Drop (SPACE)</span>
            </div>
            <div className="_1pg0 oW6K text-[#111111] text-[16px] leading-[1.6] text-center whitespace-nowrap [top:0px]" style={{ left: "196px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#dd1a1a]" />
              <span>Reset(R)</span>
            </div>
            <div className="_1pg0 oW6K text-[#111111] text-[16px] leading-[1.6] text-center whitespace-nowrap [top:0px]" style={{ left: "106px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#2dc421]" />
              <span>Sound(S)</span>
            </div>
            <div className="_1pg0 oW6K text-[#111111] text-[16px] leading-[1.6] text-center whitespace-nowrap [top:0px]" style={{ left: "16px" }}>
              <i className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#2dc421]" />
              <span>Pause(P)</span>
            </div>
          </div>
          <div className="block">
            <div className="_2iIk bottom-[5%] leading-none right-auto text-center whitespace-nowrap">
              <div className="_2fH- bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(0px,_-3px)_scale(1,_2)]" />
              </div>
              <div className="_I0Q bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(-7px,_3px)_rotate(-90deg)_scale(1,_2)]" />
              </div>
              <div className="_1Pbk bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(0px,_9px)_rotate(180deg)_scale(1,_2)]" />
              </div>
              <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] text-[#acc3c1] text-[16px]">
                <em className="border-solid border-[6px] block left-1/2 absolute top-1/2 w-0 [border-color:transparent_transparent_rgb(172,195,193)] [border-image:none] [transform:translate(7px,_3px)_rotate(90deg)_scale(1,_2)]" />
              </div>
            </div>
            <div className="_2iIk _I0Q bottom-[5%] leading-none right-[115%] text-center whitespace-nowrap">
              <p className="text-left">
                <a className="text-site-import-accent cursor-alias text-[30px] relative no-underline z-1" href="https://github.com/chvin/react-tetris" rel="noopener noreferrer" target="_blank" title="View data source">GitHub:</a>
                <br />
                <br />
              </p>
              <div className="_3qj_ bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#364d4b] bottom-[5%] text-[#acc3c1] text-[16px] tracking-[2px] leading-[80px]">SPACE</div>
            </div>
            <div className="_2iIk _111n cursor-none leading-none right-[115%] text-right whitespace-nowrap">
              <img src="data:image/png;base64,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" alt="QR code" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
