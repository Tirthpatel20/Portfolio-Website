import type { Project } from "../lib/projects";

export function ProjectArt({ id }: { id: Project["id"] }) {
  if (id === "zip") return (<div className="project-visual zip-visual" aria-hidden="true">
                <div className="zip-window">
                  <div className="window-top"><span></span><span></span><span></span><b>zip.link</b><i>⌕</i></div>
                  <div className="zip-content">
                    <span className="zip-avatar">Z</span>
                    <div className="zip-title-lines"><strong>Link analytics</strong><small>Track every click</small></div>
                    <div className="zip-link-row"><span className="link-icon">↗</span><span></span><b>LINKS</b></div>
                    <div className="zip-link-row"><span className="link-icon">◈</span><span></span><b>↗</b></div>
                    <div className="zip-link-row"><span className="link-icon">◎</span><span></span><b>↗</b></div>
                  </div>
                </div>
                <span className="visual-caption">REAL-TIME LINK ANALYTICS</span>
              </div>);
  if (id === "medrella") return (<div className="project-visual medrella-visual" aria-hidden="true">
                <div className="medrella-orb"></div>
                <div className="medrella-card">
                  <span className="medrella-symbol">m.</span>
                  <span className="medrella-label">BOOK BETTER.<br />CARE, EVERY DAY.</span>
                  <span className="medrella-button">Find a doctor <b>↗</b></span>
                </div>
                <span className="medrella-stamp">CARE<br />IN COLOR</span>
              </div>);
  return (<div className="project-visual semester-visual" aria-hidden="true">
                <div className="semester-board">
                  <div className="semester-top"><span>SEMESTER<br /><b>SYNC</b></span><span className="semester-menu">•••</span></div>
                  <div className="semester-week"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span></div>
                  <div className="calendar-grid">
                    <span className="class-block class-lecture">CS 240<br /><b>09:30</b></span><span></span><span></span><span className="class-block class-lab">DESIGN<br /><b>11:00</b></span><span></span>
                    <span></span><span className="class-block class-study">STUDY<br /><b>10:00</b></span><span></span><span></span><span className="class-block class-lecture">CS 240<br /><b>13:30</b></span>
                    <span className="class-block class-lab">DESIGN<br /><b>09:00</b></span><span></span><span className="class-block class-study">FOCUS<br /><b>12:00</b></span><span></span><span></span>
                  </div>
                  <div className="semester-footer"><span>YOUR SEMESTER, IN SYNC</span><span>↗</span></div>
                </div>
                <span className="semester-shape"></span>
              </div>);
}
