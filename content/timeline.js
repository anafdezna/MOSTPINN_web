/* =====================================================================
   MOST-PINN: PROJECT TIMELINE (planned milestones and events)
   ---------------------------------------------------------------------
   - "month": project month (1 to 48). The date is calculated automatically
     from projectStart in settings.js.
   - "date": write the real date (YYYY-MM-DD) as soon as it is fixed.
     If "date" is filled in, it is used instead of "month".
   - "end": optional last day, for events lasting several days.
   - After an event, create its folder in content/events/ and write in its
     "timeline" field the same title used here. The timeline then shows a
     "Read the report" link and uses the real date of the event.
   - Status (completed / next / coming up) is calculated automatically
     from today's date. You never need to mark items as done.
   ===================================================================== */

MOSTPINN.timeline = [
  { month: 1,  date: ``, end: ``, kind: `Meeting`,   title: `Online kick-off meeting`,                         place: `Online` },
  { month: 2,  date: ``, end: ``, kind: `Deliverable`, title: `Initial Data Management Plan (D5.1)`,            place: `` },
  { month: 4,  date: ``, end: ``, kind: `Deliverable`, title: `Project website (D5.2)`,                         place: `` },
  { month: 6,  date: ``, end: ``, kind: `Fortnight`, title: `1st MOST-PINN Fortnight`,                         place: `Turin, Italy` },
  { month: 6,  date: ``, end: ``, kind: `Milestone`, title: `MS1: Problem definition and data preparation`,   place: `` },
  { month: 18, date: ``, end: ``, kind: `Fortnight`, title: `2nd MOST-PINN Fortnight and first mid-term meeting`, place: `Volos, Greece` },
  { month: 24, date: ``, end: ``, kind: `Milestone`, title: `MS2: Models developed and trained`,               place: `` },
  { month: 30, date: ``, end: ``, kind: `Fortnight`, title: `3rd MOST-PINN Fortnight`,                         place: `Bilbao, Spain` },
  { month: 33, date: ``, end: ``, kind: `Milestone`, title: `MS3: Models deployed in both use cases`,          place: `` },
  { month: 36, date: ``, end: ``, kind: `Meeting`,   title: `Second mid-term meeting`,                         place: `` },
  { month: 42, date: ``, end: ``, kind: `Fortnight`, title: `4th MOST-PINN Fortnight`,                         place: `Paris, France` },
  { month: 48, date: ``, end: ``, kind: `Milestone`, title: `MS4: Final assessment and close-out meeting`,     place: `Online` },
];
