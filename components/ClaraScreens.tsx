/** Three small product screens that swap while the Clara section is pinned. Pure HTML/CSS. */
export default function ClaraScreens() {
  return (
    <div className="device" aria-hidden="true">
      <div className="device-bar"><i /><i /><i /><span>clr.koodh.com</span></div>
      <div className="device-body">
        <div className="scr scr-0">
          <div className="scr-side">
            <b>Clara</b>
            <span className="on">News</span><span>Schedule</span><span>Network</span>
          </div>
          <div className="scr-main">
            <div className="scr-row head"><b>Articles</b><em>New article</em></div>
            {["New studio opens", "Summer schedule is live", "Interview: the morning show", "Festival weekend recap"].map((t, i) => (
              <div className="scr-row" key={t} style={{ ["--i" as string]: i }}><span className="thumb" /><span>{t}</span><small>{i === 0 ? "Draft" : "Live"}</small></div>
            ))}
            <div className="scr-sched">
              {["07:00 Breakfast", "10:00 Midday", "16:00 Drive time"].map((t, i) => <span key={t} style={{ ["--i" as string]: i }}>{t}</span>)}
            </div>
          </div>
        </div>
        <div className="scr scr-1">
          <div className="stage" />
          <div className="lower"><b>Chiel van Gansewinkel</b><span>Live from the studio</span></div>
          <div className="ticker"><span>BREAKING · Festival line-up announced · Traffic quiet on the A2 · Next up: the evening show · </span><span>BREAKING · Festival line-up announced · Traffic quiet on the A2 · Next up: the evening show · </span></div>
          <div className="live">LIVE</div>
        </div>
        <div className="scr scr-2">
          <div className="mail">
            <div className="mail-hero" />
            <div className="mail-l w80" /><div className="mail-l w60" /><div className="mail-l w70" />
            <div className="mail-btn">Read more</div>
          </div>
          <div className="send">
            <b>Sending to 2,480 subscribers</b>
            <div className="send-bar"><i /></div>
            <div className="send-stats"><span><b>48%</b> opened</span><span><b>12%</b> clicked</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
