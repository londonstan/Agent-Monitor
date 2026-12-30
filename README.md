# Agent Monitor

A dashboard of Stan's scheduled agent tasks across Claude, ChatGPT and Muse. Netlify serves it from this repository.

- **Page:** `index.html`
- **Data function:** `netlify/functions/tasks.js`, which reads the Task Status tab of the Agent Monitor Google Sheet (`1LRhPorCk_RhBVdWVDcECOD2g_uwmjKiOLMYp3UwLl8A`).
- **Rules:** the Agent Monitor Logic tab of that sheet holds the full rules for agents. This README logs structural changes to Stan's files so that every agent can see what changed and when.

## Rules every agent should know

1. **AM-27, Claude is the reference agent.** Claude's version of each task, on the Task Specifications tab, is the definitive one.
   1. Stan is making the Claude tasks sound first. Once he is satisfied with a task, he will ask ChatGPT and Muse to replicate it.
   2. Until then, ChatGPT and Muse do not redesign tasks, change specifications or create new tasks.
   3. The definitive set is still a work in progress.
2. **AM-11, status X.** A task deleted for one agent keeps its Task Status row, marked X, until it is deleted for all three agents. Then all its rows go.
3. **AM-24, removed-tasks register.** Every removed task is listed on the Agent Monitor Logic tab.
4. **AM-25, reminders.** Reminders go in Stan's Gmail calendar (sdlewry@gmail.com), not in scheduled tasks.
5. **AM-28, never use TickTick.** No agent reads, creates or updates TickTick tasks.
6. **AM-26, structure changes.** Log every change to the structure of Stan's files, both on the Agent Monitor Logic tab and in this README.
7. **AM-29, reading does not need a prompt.** No agent stops to ask Stan before reading something a task needs. Rules on writing, sending, publishing and deleting are unchanged.

## Next version

Saved for later on 27 December 2026. Nothing here has been changed yet; confirm each with Stan before starting it.

- Rename "Next task suggestions" to "Next job task suggestions".
- Job preparation: cut the backup runs, which mostly find nothing waiting. Proposed: the :32 task at 09:32, 13:32 and 17:32, and the :02 task at 19:02 only. Keep both tasks switched on, because the job search tasks start them when they log a job.

## Change log

### 2026-12-30

- AM-37: careers cloud task 4 now targets 100 distinct sites, skips inaccessible sites immediately, uses own-log 24-hour cooldown and prioritizes search breadth over exhaustive coverage. Updated four ChatGPT prompts without changing enabled/paused states.

- Added shared AM-33–36 (execution checklist, recoverable checkpoints, evidence-based completion and Main job boards checklist), plus ChatGPT only 05 (batched reads). Archived old prompt definitions and accessible live ChatGPT prompts; no changes to schedules, task IDs, existing status colours or platform limits.

### 2026-12-28

- **New task (28 December, Stan):** 8.1 [Claude] LinkedIn Connection Statuses, ID Claude_linkedin_connection_statuses, trig_01YSAipmMRTt4pxaEYGTJPBm, hourly at :47, 08 to 19 London, every day. Reads LinkedIn in Stan's Chrome and records accepted requests, only for people believed to be pending: primary contacts and Maybes 1 to 4. Task Specifications row 157 and a new Task Status row.
- **New on-demand task (28 December, Stan):** 8.3 [Claude] Apply for me, trig_01NZJC8mXFkqo4cEvxhnqnwZ. No schedule: started by a button on a job card. Fills in the employer's form in Stan's Chrome, stops before submitting, and logs in the CONTACTS 50 Change Log. Not yet run.
- **New on-demand task (28 December, Stan):** 8.2 [Claude] LinkedIn buttons on the job cards, trig_01ESF1XTUHgbiozMfShf8F83. No schedule: it runs only when Stan presses a LinkedIn button on a job card. Sends one message or one connection note to Maybe 1-4 or the owner, then logs the result in the CONTACTS 50 Change Log. Replaces the page's use of trig_01LkzSDNUvGzKBQFpYgA23ag, which is still switched on but no longer used by the page. Not yet proved on a real send.
- **Own-site adverts are permanent (28 December, Stan):** a job on the company's or agency's own website is now set to permanent, the same as LinkedIn jobs, unless it shows a sign of being a contract: it says contract, interim or fixed term, gives a day or hourly rate, or mentions IR35, umbrella or a limited company. Task Specifications column L, rows 39 (Job Collection), 48 (LinkedIn Job Search) and 61 (Job Preparation).
- **Best-guess email addresses (28 December, Stan):** Job preparation, Job connecting (Claude and Muse copies) and the LinkedIn maybe contacts sweep now always put in a best guess when no address is published: the company's known pattern, or firstname.lastname@ its own domain. Every guess ends "(INFERRED)". Task Specifications column L, rows 25, 40, 60 and 61.
#### Dashboard: Muse pop-up has Mark as unread and Copy

At Stan's request. Opening a Muse report already marks it as read, so the button now says Mark as unread. It puts back the old colour and clears that report from columns F and G of Task Status. The colour comes from the browser that opened the report, otherwise from the task's last finished run on Run History. The new Copy button copies the task name, status, time and report. The link to the Muse app is gone.

#### One-platform rules are now called Claude only, ChatGPT only and Muse only

At Stan's request. These names replace Claude G-, ChatGPT G- and Muse G- on the Agent Monitor Logic tab, with the same numbers and the same rules. Saved prompts and older entries below still say G-; rule AM-01 explains it.

#### Rule titles: Claude G-, ChatGPT G- and Muse G- for one-platform rules

At Stan's request. A rule with no platform name applies to every platform, so COMMON RULE is gone from the titles on the Agent Monitor Logic tab. AM-03, AM-17, AM-18 and AM-19 are now ChatGPT G-01 to G-04, and the AM-12 rows are Claude G-08 to G-13. Old numbers stay in the titles, because saved prompts still use them.

#### New Muse-specific rule Muse G-07: no Indeed connector

At Stan's request. Muse has no Indeed connector, so its Main job boards runs were marked Blocked whenever nothing new was found. A missing Indeed connector no longer counts as an error for Muse copies. Rule on the Agent Monitor Logic tab; Muse entries in Task Specifications now point to Muse G-01 to G-07.

#### Job tracker filters cover every column and row

At Stan's request. On the three job tabs in CONTACTS 50 the filter reaches the last column and last row (Spreadsheet Logic rule 70).

#### Jobs with SC or DV in the title are never logged

At Stan's request. Added to Step 2 of Job Collection in Task Specifications, which tasks 2 to 6 use, and to Spreadsheet Logic rule 09 in CONTACTS 50.

#### Job tracker: new columns Found by and Found by ID

At Stan's request. They name the scheduled task that found each job, plus its permanent ID in case tasks are renamed. Jobs with no record of who found them are left blank.

#### Task 6 is now called LI jobs

At Stan's request. It was LinkedIn job search. Only the short name in Task Status column B and the Claude Prompts tab changed.

#### Task 4 is now called Careers pages - cloud, and task 5 Careers pages - browser

At Stan's request. They were Job sites long search - cloud and - browser. Only the short names in Task Status column B and the Claude Prompts tab changed; IDs, official names and scheduled task names keep the old names.

#### Task 2 is now called Main job boards, and task 3 Job emails

At Stan's request. They were Job collection and Email job alerts search. Only the short names in Task Status column B, the info text and the Claude Prompts tab changed; IDs, official names and scheduled task names keep the old names.

#### Job tasks kept together: Christmas cards is 12, Send CV human scan is 13

At Stan's request. Old 24 (LinkedIn Christmas cards) is now 12 and old 25 (Send CV human scan) is now 13, straight after 11 (Next task suggestions). Old 12 to 23 moved down two, to 14 to 25; 26 and 27 are unchanged. **Where:** Task Status column B, for all agents, and the pictures in `index.html`. IDs, column C, Task Specifications and scheduled task names were left alone: match by ID.

#### Dots line up, and the text under them is closer

At Stan's request. Every dot keeps the same space under it for up to two lines of text, so dots in a row line up whether they have one line or two. The two lines are now 11px apart. CSS only, in `index.html`.

#### Opened runs: one line per run, agents side by side

At Stan's request. When a repeated task is opened, runs with the same number and time (for example 2.1 · :02) share one line, with each agent in its own column. Before, each agent's run had a line of its own. Changed in `renderTasks` in `index.html`.

This works for Muse too. A run is now recognised by its short name in Task Status column B (a number such as 2.1, then "run :02"), whichever agent it belongs to, so a new Muse row with the same short name lands on the same line. The official name no longer has to say "instance".

#### Job sites long search: jobs pages, not single adverts

At Stan's request. Cloud runs 4.1 to 4.4 now open the page where each site posts all its jobs (Board link in Job Boards and Alerts), instead of web-searching for adverts. Reports for tasks 4 and 5 start with how many jobs pages opened and which would not, then only the jobs added.

#### Job sites long search: four cloud runs and four browser runs, every hour, every day

At Stan's request.

- **Cloud, 4.1 to 4.4:** :10, :25, :40 and :55. **Browser, 5.1 to 5.4 (laptop must be on):** :14, :29, :44 and :59. Every hour of every day, weekends included.
- **Shared instructions:** Task Specifications rows 45 (cloud) and 51 (browser). Each run has its own Task Status row: 4.1 and 5.1 keep their old rows and IDs; the new rows are 132 to 137, IDs `Claude_job_sites_long_search_cloud_2` to `_4` and `Claude_job_sites_long_search_browser_2` to `_4`.
- **Folding on the dashboard:** repeated runs fold into one line only if the official name (Task Status column C) says "instance" and a number, or "sweep" and a letter (`isRun` in `index.html`), so these eight say instance 1 to 4.
- **Batches:** up to 20 sites a run, searched longest ago first, leaving out any site searched in the last 24 hours. A cloud run may make 35 web calls (was 100).
- **CONTACTS 50:** 159 large UK employers added to Job Boards and Alerts as Untested.

#### Archived job folders: rest read, 148 more companies added

At Stan's request, in CONTACTS 50. 1,885 of 1,936 archived job folders now read; the other 51 gave no readable emails. 148 new company domains added to Prospective Job Sites (now 756), 69 with a jobs page found by web search but not opened. Those 69 also went into Job Boards and Alerts as Untested, so task 4 will test them.

#### Task 4 tests the Untested sites and runs hourly; STOXX 600 added

At Stan's request, so that every site is covered within 48 hours.

- **Task 4 (Job sites long search - cloud):** also takes Untested rows that have a link, and sets "Search method" to Cloud if they work or Browser if they don't. Runs hourly at :10, 07:10 to 18:10 on weekdays, plus 07:40 and 13:40.
- **CONTACTS 50, Job Boards and Alerts:** 450 STOXX Europe 600 companies added as Untested; jobs pages added for 98 Ban the Box employers; four closed employers marked Dead.

#### Job Boards and Alerts: big lists added, cloud test written in, new "Ban the Box" column

At Stan's request, on CONTACTS 50, tab Job Boards and Alerts.

- **Added as Untested:** 243 FTSE 350 companies, 490 S&P 500 companies and 191 Ban the Box employers that were not already there.
- **Cloud test (28 December):** sites whose jobs page showed jobs are Cloud; the rest are Browser. Now 180 Cloud and 195 Browser.
- **New column S, "Ban the Box":** Yes for employers on Business in the Community's June 2026 list. One row (Morson) says Check.
- **Info buttons for tasks 4 and 5:** they now point to the tab instead of naming every site.

#### Job sites long search works in batches

At Stan's request: no site has priority, and every site should come round within 48 hours. Each cloud run (task 4) takes the 60 Cloud sites searched longest ago; each browser run (task 5) takes the 20 Browser sites searched longest ago. First and second halves are gone. Task 5 runs every two hours on weekdays, 08:47 to 18:47; task 4 keeps its four times. 250 sites from Prospective Job Sites were added to Job Boards and Alerts as Untested, a new "Search method" value that neither task searches.

#### New tab "Prospective Job Sites" in CONTACTS 50

At Stan's request: 608 company email domains from his archived job folders (1,275 of 1,936 folders read), 259 with a jobs page found by web search but not opened. All are Prospective. No task searches them, and none goes into Job Boards and Alerts until Stan says so.

#### Job sites long search split in two; LinkedIn maybe sweep switched on

At Stan's request.

- **4. Job sites long search - cloud (`Claude_7a7c6b0dd3ec4a79a8a2bfe31ffd4c22`, ID and times unchanged):** web search only, for the sites marked Cloud.
- **5. Job sites long search - browser (new, `Claude_job_sites_long_search_browser`, scheduled task `trig_01KcUYziKy7NYVUAvXBtzcgj`):** weekdays 08:47 and 13:47, in Stan's own Chrome, for the 19 sites marked Browser because web search failed on them. Laptop must be on. Claude only.
- **CONTACTS 50, Job Boards and Alerts:** new columns "Search method" (Cloud, Browser, Other task, Prospective, Dead, Not a site) and "Browser search link". Both tasks choose their sites from "Search method".
- **New numbers:** everything that was 5 to 26 moved up by one, for all agents.
- **Current order (replaces all earlier lists):** 1 London events, 2 Job collection, 3 Email job alerts search, 4 Job sites long search - cloud, 5 Job sites long search - browser, 6 LinkedIn job search, 7 Job preparation, 8 Call prep cards, 9 Job connecting, 10 LinkedIn maybe sweep, 11 Next task suggestions, 12 Dog walking, 13 Rental replies, 14 Rental search, 15 and 16 the Rental Replies copies, 17 Rental Reply Watch, 18 London Rental Bargains, 19 Check weekend accommodation, 22 Flat search, 23 Viewer sync, 24 LinkedIn Christmas cards, 25 Send CV human scan.
- **Where:** Task Status column B, a new row at the bottom of Task Status, a new row on Task Specifications and on Claude Prompts, and the pictures in `index.html`. Numbers in column C, in Task Specifications column K and in most scheduled task names were left alone, so match by ID only (Claude G-06).
- **LinkedIn maybe sweep (10.1 to 10.4):** all four scheduled tasks switched on, hourly at :07, :22, :37 and :52, every day. It sends nothing.

#### Task 100 (Stats snapshot) removed

At Stan's request: he does not want to see it on the dashboard. It only counted flats by status each night at 23:45. An Apps Script in CONTACTS 50 does the job counts, and that is unaffected.

- **Claude (`Claude_1d40c1248d4a4c16b98ee7879cac703a`):** scheduled task deleted; Task Specifications entry and Claude Prompts row removed.
- **ChatGPT (`Automation_4d89e42b557c819188f764f0e06a8e71`):** its automation was marked Paused and has not been deleted in ChatGPT. It must stay off.
- **Task Status:** both rows removed. This is an exception to status X (AM-11), because Stan asked not to see the task. There was no Muse row.
- **Property Tracker:** the Status History tab is kept, but nothing adds to it any more.

### 2026-12-27

#### The page shown while a task's chat opens is now dark

At Stan's request: it was white, and the flash hurt Stan's eyes. Tapping a circle still marks the result as checked, then opens the chat. Changed in `index.html` only.

#### Common rule AM-31 changed: rows of diamonds are now 16 wide

At Stan's request: 16 diamonds instead of 10, to fill the width of an iPhone 17 screen. 16 is an estimate until Stan confirms that it fits at the text size on that phone. To change it, change AM-31 only.

#### Claude task 1 (London events): opens every event-related email from the last 24 hours

At Stan's request. Each run now searches the last 24 hours of email instead of 2 days, and opens every email from a venue, theatre, gallery, listings site or London newsletter, not only those whose preview looks like event news. The report names the senders opened and says why others were skipped. Changed in Claude's Task Specifications row only; ChatGPT and Muse are unchanged.

#### Common rule AM-31 changed: summary stats go in a small table

At Stan's request. In every task's report, the summary is now one plain sentence, then a two-column table of stats, one per row. Muse, and anywhere tables do not show, puts one stat per line. The rest of the layout is unchanged.

#### Next task suggestions moved above Dog walking; plus sign for tasks with several runs

At Stan's request. Display order only: no ID, schedule or instruction changed.

- **New numbers:** Next task suggestions is now 10 and Dog walking 11, in Task Status column B for all agents. Muse's retired Recruiter email follow-ups shares the Next task suggestions row, so it is 10 too. The pictures in `index.html`, looked up by number, were swapped to match.
- **`index.html`:** a task with several runs shows a small + after its name (− when open), instead of an arrow before its number. The refresh button is now a circular arrow instead of the word.

#### New common rule AM-32: write Running first; the dashboard refreshes itself

At Stan's request: he wants to see that a task is moving as soon as it starts. Runs read all the rules before writing Running, which took 28 seconds in one run.

- **AM-32 (Agent Monitor Logic tab):** the first action of every run, on every platform, is to write Running in column E of its own Task Status row. AM-09 and AM-11 now point to it, and Claude G-01 was reworded to match.
- **Prompts:** the 11 switched-on Claude cloud tasks now have that step as their first paragraph.
- **Not changed yet:** paused tasks (add the step before switching one on, as AM-32 says), LinkedIn job search (its prompt can only be edited on Stan's computer), and ChatGPT and Muse prompts.
- **`index.html`:** the page fetches the colours again every 30 seconds while it is on screen. It waits while a pop-up is open or a click is being saved, and does not do it on a link that opens a Muse report.

#### New common rule AM-31: report layout for every task on every platform

At Stan's request: diamonds were scattered through single runs, because each task was told to put them around every message it posted.

- **AM-31 (Agent Monitor Logic tab)** is the only place the layout is defined. It applies to Claude, ChatGPT and Muse tasks, existing and new.
- **Layout, in this order:** a row of diamonds; the run's date and time and the task's name; a summary with stats, including successes; what matters, most important first; reference details; a row of diamonds. Those are the only two rows of diamonds in a run.
- **Muse:** the same layout, written as plain text in Task Status column H, which the page shows in the pop-up.
- **How tasks find it:** AM-11, which task instructions point to, now sends them to AM-30 and AM-31. AM-09 says new tasks must be told to read all three.
- **Claude only:** Claude G-03 now says a run posts one message, its report, and keeps the timestamped log in the chat's tool steps. Claude G-02 was reworded to match.
- **Old wording replaced (18:32):** the Claude rows in Task Specifications and 31 Claude scheduled task prompts now point to AM-31 instead of asking for diamonds around every posted response. Paused tasks stay paused.
- **Titles:** the shared AM- rules now say COMMON RULE. AM-03, AM-12, AM-17, AM-18 and AM-19 are for one agent only, so they do not.
- **Not changed:** 13 prompts tied to Stan's computer, which can only be edited there (AM-31 overrides them); 7 old replaced copies that are switched off; ChatGPT and Muse rows in Task Specifications; reports already posted.

#### Follow-up recommendations is now Next task suggestions

At Stan's request: task 11 has a new name only. Its ID (`Claude_66321e730b2f481189cf1fe2e867412c`), schedule and instructions are unchanged. Renamed in Task Status columns B and C (Claude and ChatGPT), Task Specifications column K and both Claude scheduled tasks. Older notes, and the instructions themselves, still say Follow-up recommendations.

#### LinkedIn maybe sweep moved to number 9, after Job connecting

At Stan's request, so that the two tasks that find contacts sit together. Display order only: it is still paused, and no schedule, ID or instruction changed.

- **New numbers:** LinkedIn maybe sweep 24 is now 9 (runs 9.1 to 9.4). Everything that was 9 to 23 moved up by one.
- **Current order (replaces the numbers in point 19 below):** 1 London events, 2 Job collection, 3 Email job alerts search, 4 Job sites long search, 5 LinkedIn job search, 6 Job preparation, 7 Call prep cards, 8 Job connecting, 9 LinkedIn maybe sweep, 10 Next task suggestions, 11 Dog walking, 12 Rental replies, 13 Rental search, 14 and 15 the Rental Replies copies, 16 Rental Reply Watch, 17 London Rental Bargains, 18 Check weekend accommodation, 21 Flat search, 22 Viewer sync, 23 LinkedIn Christmas cards, 24 Send CV human scan. (100 Stats snapshot was removed on 28 December.)
- **Where:** Task Status column B, for all agents, and the pictures in `index.html`, which are looked up by number. Numbers in column C, in Task Specifications column K and in scheduled task names were left alone, so they may show older numbers. Match by ID only (Claude G-06).

#### Claude tasks 3, 4 and 5 switched on; new Claude Prompts tab

- Switched on at Stan's request, weekdays, London time, first runs 28 December: 3 Email job alerts search (hourly :12, 07-18), 4 Job sites long search (first half 07:10 and 13:10, second half 07:40 and 13:40), 5 LinkedIn job search (hourly :22, 08-18, Stan's computer and Chrome). Status is Grey until the first run; the page shows a light grey task with no chat link as "Not run yet" instead of "Checked".
- New sheet tab `Claude Prompts`: one row per current Claude scheduled task, with schedule, permanent ID, full prompt (live copy of Task Specifications column L) and extra launch rules. Prompts for tasks 22 and 23 added to Task Specifications.
- AM-27: ChatGPT and Muse never edit Claude's cells.

#### Claude task 2 (Job Collection): 12 scheduled tasks, 11 paused

At Stan's request, so that the job search can be stepped up to every 5 minutes.

1. **On:** 2.1 (`trig_01WirkXodYdnCcczdBiCwot2`).
2. **Paused:** 2.2 (`trig_01QajapkCm1kNscVBgJYAMjt`) and ten new ones, 2.3 to 2.12. Their IDs are in Task Status column A.
3. **Times, in number order:** 2.1 :02, 2.2 :07, 2.3 :12, 2.4 :17, 2.5 :22, 2.6 :27, 2.7 :32, 2.8 :37, 2.9 :42, 2.10 :47, 2.11 :52, 2.12 :57. For even gaps switch on 2.1 and 2.7 (every 30 minutes), 2.1, 2.4, 2.7 and 2.10 (every 15), or all 12 (every 5).
4. **Instructions:** all 12 share the one Task Specifications entry and the lock in `T2 Run Log`.
5. **Rows:** ten rows added under 2.2 on Task Status, so later rows moved down 10. Match rows by ID, never by row number.

#### Repeated tasks collapse

At Stan's request.

1. **Dashboard page:** a task with several runs shows one dot and a count of how many are on and paused. Tap the task's name on the left to see every run on its own line; tap it again to close. Dots only ever open logs. While the list is closed, the top dot is the run that most needs attention.
   Each task also has a small picture; its background shows the family (plum events, teal jobs, ochre homes, slate the rest), not a status. The "i" in a circle beside each task opens a plain English explanation: what it looks at and which fields it fills in.
4. **New column:** Task Status column J, "What it does", holds that plain description, in the task's Claude row (the first run for tasks with several). Update it whenever a task's instructions change.
2. **Task Status tab:** tasks 2, 21 and 24 now have collapsed row groups, as task 20 already did.
5. **Naming:** the page recognises a run by "instance N" or "sweep A" in Task Status column C. Keep that wording for new runs.

#### Vacancy ownership is now Job enrichment; tasks 1 and 2 changed (27 December)

At Stan's request. Claude first; ChatGPT and Muse are to follow.

1. **Job enrichment:** Vacancy ownership became Job enrichment (Claude). It fills gaps and contact details in CONTACTS 50 and never contacts anyone. Its ID is unchanged.
2. **Task 2:** takes everything the advert itself shows, now including email, phone, LinkedIn, IR35 and days in the office. It also works through Stan's own list of about 135 job boards, agencies and company sites in turn (CONTACTS 50, tab Job Boards and Alerts), 12 an hour, and records progress in that tab's new columns "Last searched (Claude)" and "Claude result".
3. **Task 1:** new sources first, then Gmail alerts, the hourly RSS file (repo `papaya-bubblegum-5fa975`, branch `feeds-data`) and 40 known websites in turn.
5. **Numbers:** Job preparation is now 3 (runs 3.1 and 3.2, was 4.5), Job enrichment and Vacancy ownership are 4 (were 3) and the paused Direct job board scan is 25 (was 4).
6. **IDs are permanent, names are only labels:** every task has an ID that never changes, and tasks find their instructions, their rows and each other by ID alone (Agent Monitor Logic, Claude G-06). Names and numbers can change at any time. Column C must still contain [Claude], [chatGPT] or [Muse], and "instance N" or "sweep A" for runs, because the page reads those.
7. **Job enrichment is on:** weekdays at 12:07 and 19:07.
8. **CONTACTS 50 marker:** new jobs waiting for Job preparation now say "[prep] to prepare" (was "[prep] T4.5 to prepare").
9. **Email job alerts:** Job collection searches the web only. Task 5, now Email job alerts search, is the only Claude task that reads job alert emails. It adds jobs to CONTACTS 50 and keeps its own log there, in the new tab T5 Run Log.
10. **LinkedIn job search:** the paused UK ITSM & Service Architecture Contracts task became LinkedIn job search. It uses Stan's own Chrome, so his laptop must be on. Its log is the new CONTACTS 50 tab LinkedIn Run Log.
11. **Numbers after that change (these replace point 5):** 1 London events, 2 Job collection, 3 LinkedIn job search, 4 Job preparation, 5 Job enrichment, 6 Email job alerts search, 25 Direct job board scan.
12. **Task 7** is now Follow-up recommendations: it reads the tracker, Gmail and calendar and recommends what to follow up. It sends and changes nothing.
13. **Laptop icon:** a task whose short name ends "– LAPTOP MUST BE ON" shows a yellow laptop on the page instead of those words. Keep the words in Task Status column B, because the page reads them.
14. **Job sites long search** is a separate task at number 4 (was Direct job board scan). It searches every site on CONTACTS 50 tab Job Boards and Alerts each round, in two halves, and logs to the new tab Job Sites Run Log. Job collection no longer does this.
15. **Numbers after that change (these replace points 5 and 11):** 1 London events, 2 Job collection, 3 LinkedIn job search, 4 Job sites long search, 5 Job preparation, 6 Job enrichment, 7 Email job alerts search, 8 Follow-up recommendations, 9 Rental replies, 10 Rental search, 11 and 12 the Rental Replies copies, 13 Rental Reply Watch, 14 London Rental Bargains, 15 Check weekend accommodation.
16. **Call prep cards** is Stan's own step at number 7: a private page on claude.ai with one full-screen card per job, reading CONTACTS 50 and Google Drive live. It is not a scheduled task and changes nothing. Its Task Status row ID is `Claude_job_connecting_c9l8uckv1a7ueurql9t5zz` (it was first called Job connecting by mistake; IDs never change). Its dot opens the page.
17. **Job connecting** is the new name of Job enrichment (ID unchanged). It finds the people to contact for each job.
19. **Numbers after that change (these replace point 15):** 1 London events, 2 Job collection, 3 Email job alerts search, 4 Job sites long search, 5 LinkedIn job search, 6 Job preparation, 7 Call prep cards, 8 Job connecting, 9 Dog walking (was 17 Dog Walking NEW), 10 Follow-up recommendations, 11 Rental replies, 12 Rental search, 13 and 14 the Rental Replies copies, 15 Rental Reply Watch, 16 London Rental Bargains, 17 Check weekend accommodation. The deleted Dog Walking 16 is now 26.
20. **Descriptions (Task Status column J):** they describe the task for all three agents, so they never name Claude, ChatGPT or Muse, and they name other tasks without numbers. They say only what the task does, and list every site it searches. Each section is one line with no blank lines; the page makes the words before the colon bold.
18. **Top of the page:** a monitor lizard beside the title, a pound sign on the Jobs button and a house on the Flats button.
21. **Performance stats:** two new tabs in the Agent Monitor spreadsheet. `Run History` has one row per run, written by the task itself on every platform (Agent Monitor Logic, AM-30, and Claude G-07): Run ID, Task ID, Agent, Started, Finished, Outcome (Success, Partial, Failed or Skipped), Results, Results are, Problems, Chat link. `Performance` works out the figures with formulas for the number of days in its cell B1; never type anything else there. `tasks.js` sends the runs in that period (`Performance` Q4:W) to the page as `runs`; the bar chart button under each task's i shows that task's own figures and graphs, worked out on the page: runs by outcome, results and typical minutes for each day, and results by time of day. A run that starts and never finishes counts as failed after 3 hours.
22. **Status word Partial:** the yellow status is now written `Partial`, not `Working`, which read as if the task was still running. The page shows any leftover `Working` as Partial. Defined in Agent Monitor Logic AM-11.
4. **Dashboard page:** each task shows its Claude short name, so task 2 now reads "Job collection".

### 2026-12-26

#### Light grey and dark grey explained; opening a Muse report marks it as read

At Stan's request.

1. **Light grey, `Grey`:** Stan has opened the latest result. The task is still active. Only the dashboard writes it.
2. **Dark grey, `Paused`:** the task is switched off.
3. **Rules changed:** AM-11 and its Grey and Paused rows on the Agent Monitor Logic tab. They used to say both words meant paused.
4. **Muse:** opening a report now marks it as read, with no need to press Acknowledge. Running and paused tasks keep their status.
5. **Refresh:** the dashboard reloads its colours when Stan returns to its tab.

### 2026-12-25

#### Claude tasks: [RETIRED] label replaced by [PAUSED]; paused prompts use Claude G

At Stan's request: Claude tasks labelled retired are paused, so they are now called paused.

1. Tasks 4, 5, 6, 7, 10, 11, 12, 13, 14 and 17 renamed from [RETIRED] to [PAUSED] in the scheduled task name and prompt, Task Status column C and Task Specifications column K. These must match exactly.
2. The prompts of all paused Claude tasks on Task Status (3 to 14, 17, 20, 21, 22, 23 and 24) now start with Claude G-01, which tells them to read every Claude G- row.
3. They stay switched off. Superseded copies, deleted tasks marked X, and ChatGPT and Muse names are unchanged.

#### Claude generic rows renamed from CG-nn to Claude G-nn

At Stan's request. Rows CG-01 to CG-05 on the Agent Monitor Logic tab are now Claude G-01 to Claude G-05: same numbers, same rules. References updated on that tab, in Task Specifications column L and in the six live Claude scheduled task prompts. Older log entries, and the prompts of paused or superseded tasks, may keep the old names: CG-nn means the Claude G- row with the same number.

#### CG-01 now says to read every CG row; new row CG-05

At Stan's request. CG-01 on the Agent Monitor Logic tab now starts "Read all lines that start with CG", so every Claude task that reads CG-01 picks up all CG rows, even if its own prompt names only some. New row CG-05 points to AM-29. Later rows on that tab moved down 1.

#### New rule AM-29: reading does not need a prompt

At Stan's request, for every task on the tracker. Added to the Agent Monitor Logic tab below AM-28; later rows on that tab moved down 1. It cannot switch off prompts that a platform itself shows: those depend on the app's or the task's own settings.

#### Claude task 1 (Daily London Event Scan): scheduled task replaced

1. **Old scheduled task:** `trig_01NMBQP4aMESTdtnCpc2vX8X`, disabled and renamed "[superseded 25/12] 1 [Claude] Daily London Event Scan". Kept for its run history.
2. **New scheduled task:** `trig_019HbvKEQNhekgvRsJLt3x2b`, same name, schedule (hourly :21), model and prompt.
3. **Reason:** GitHub repo not attached. The 08:22 London run got HTTP 403, "GitHub access to this repository is not enabled for this session".
4. **Unchanged:** the Task Status row and Task Specifications row 36. Both are matched by ID `Claude_892fd1a7a7bd4cd08e0e0fd92cbc8de6`, not by trigger ID.

### 2026-12-24

#### Purple circle while a task is running

At Stan's request. A run writes `Running` to Task Status column E as it starts (rule CG-01) and its final status as it ends. The page draws `Running` purple. Clicking a purple circle opens the run's chat without changing its status.

### 2026-12-23

#### New Claude task 24: LinkedIn maybe contacts sweep (4 instances)

Added at Stan's request, staggered hourly so a run starts every 15 minutes. Each run needs Stan's computer and Chrome (LinkedIn signed in).

1. 24.1 `trig_01KVfqXJczPKJhDdALQVA19A`, hourly :07.
2. 24.2 `trig_014oQYergcZSRPcsxtE99JrQ`, hourly :22.
3. 24.3 `trig_01EBgug7ko7nieDv3RHhnBkA`, hourly :37.
4. 24.4 `trig_017AdVjxRHTbLjB1hTmGHRMa`, hourly :52.

What it does, on CONTACTS 50 ('New Jobs – Dark'), for jobs whose owner is not confirmed (column AS not Y), applied jobs first: finds Maybe 1 / Maybe 2 LinkedIn profiles (AQ), records dates already messaged (J, AY), drafts a ready-to-send note (AK) and logs to the Change Log. It sends nothing; Stan approves sends. Rows added to Task Status (rows 61 to 64), status Grey until first run.

Later on 23/12: task 24 moved to the standard set-up. Its instructions now live in Task Specifications row 60 (ID `Claude_2ad0fbdb31ca4bd184057b72130b96d8`); each of the four scheduled tasks reads CG-01 to CG-03 first, writes its own chat link and status to its Task Status row (matched by trigger ID in column A), and now covers Maybe 1 to Maybe 4. CONTACTS 50 gained Maybe 3/4 columns (New Jobs – Dark AZ–BG; £60k–£80k BA–BH) and Status History rows 23–32 plus history columns BK–BT.

### 2026-12-19

#### Dashboard page (this repo)

1. Deleted tasks show a plain "X" instead of a status dot.
2. A task row is hidden once the task is deleted for all three agents.
3. The column order is now Task, Claude, ChatGPT, Muse. Claude used to be the second column.

#### Agent Monitor sheet

1. **New status value X (AM-11).**
2. **Claude tasks deleted:** 13 (Sentinel), 15 (Hiscox), 19 (Max at Experis), 22 (Craven Terrace), 23 (Tuesday recruiter replies) and 24 (Tical's reply).
   1. Each was a calendar reminder, not a job for an agent. The reminders are now in the calendar.
   2. Their Task Specifications entries are removed.
   3. Their Task Status rows are marked X.
3. **The same six tasks deleted for ChatGPT, as rows marked "[DELETED]".** Their Muse rows are marked X.
4. **Claude tasks 2 (Rental Replies) and 4 (Rental Property Search) set to Paused.** Their scheduled tasks were already switched off.
5. **New task 26, "[Claude] Job and property status nightly snapshot":**
   1. Runs for Claude only, nightly at 23:45 Europe/London.
   2. Task Status row 64 and Task Specifications row 62.
   3. Scheduled task `trig_01TJorv6A6SQ3pw4obRkKRf5`, renamed to match.
   4. Its prompt lives in the scheduled task, and the spec row is a copy. Change both together.
6. **Claude tasks 12 (Finish Tracker Deployment) and 20 (Collect today's one-off task results) deleted.** Both were one-offs that had already done their job. Their scheduled tasks are deleted, their Task Specifications entries are removed, and their Task Status rows are marked X. The ChatGPT and Muse copies still exist.
7. **New rules on the Agent Monitor Logic tab:**
   1. AM-24, removed-tasks register.
   2. AM-25, reminders.
   3. AM-26, structure-change README.
   4. AM-27, Claude is the reference agent.

#### Task renumbering (later on 19/12)

Tasks are now numbered by theme: London events first, then the job hunt, then rent, then other tasks, then 100. **Any task number in this log above this heading uses the OLD numbering.**

The renumbering covers all three agents:

1. Task Status columns B and C.
2. Task Specifications column K and the state-block headers in A:H.
3. Claude's scheduled task names, and the task name each Claude prompt looks up.

IDs are unchanged, so any lookup by ID still works.

| New | Old | Task |
|---|---|---|
| 1 | 1 | Daily London Event Scan |
| 2 | 9 | Job Discovery & CV Production |
| 3 | 14 | Vacancy Ownership Progress |
| 4 | 11 | Direct job board scan (retired) |
| 5 | 17 | Weekday job alert scan (retired) |
| 6 | 18 | UK ITSM & Service Architecture Contracts (retired) |
| 7 | 25 | Recruiter email follow-ups (retired) |
| 8 | 2 | Rental Replies |
| 9 | 4 | Rental Property Search |
| 10 | 5 | Rental Replies NEW (retired) |
| 11 | 7 | Rental Replies NEW NEW (retired) |
| 12 | 10 | Rental Reply Watch (retired) |
| 13 | 16 | London Rental Bargains (retired) |
| 14 | 21 | Check weekend accommodation (retired) |
| 15 | 3 | Dog Walking |
| 16 | 6 | Dog Walking (retired) |
| 17 | 8 | Dog Walking NEW (retired) |
| 18 | 12 | Finish Tracker Deployment (deleted for Claude; still on Muse and ChatGPT) |
| 19 | 20 | Collect today's one-off task results (deleted for Claude; still on Muse and ChatGPT) |
| 100 | 26 | Job and property status nightly snapshot (Claude only) |

Old tasks 13, 15, 19, 22, 23 and 24 were X for all three agents. They have been removed entirely from Task Status and Task Specifications.

**After the renumbering:** Claude's copies of tasks 15 (Dog Walking) and 16 (Dog Walking, retired) were removed at Stan's request. Their scheduled tasks are deleted, the task 16 spec row is removed, and their Task Status rows are marked X. The ChatGPT and Muse copies still exist.

**Muse X removals (later on 19/12):** Muse copies of tasks 15 (Dog Walking), 16 (Dog Walking, retired), 18 (Finish Tracker Deployment) and 19 (Collect today's one-off task results) were removed at Stan's request after the Claude copies were marked X. Their scheduled tasks are deleted, their Task Specifications entries are removed, and their Task Status rows are marked X. ChatGPT copies were already X, so all three agents are now X for these tasks; comparison rows are retained pending full row removal.

ChatGPT and Muse: if your own task name or prompt still quotes an old number, Stan will rename it in your app.

#### Job tasks redesign (later on 19/12)

**The agreed job pipeline:**

1. **T2 Collect:** finds new jobs and logs them.
2. **T3 Prepare:** contacts, Tier, CV, cover letter, LinkedIn message, email draft and call pitch. Sends a ★★★★★ push for High jobs.
3. **T4 Summarise:** a digest of Standard jobs at 12:30 and 19:00.
4. **T5 Send:** sends only what Stan has approved.
5. **T6 Chase:** follows up anything unanswered after 2 days for a contract or 4 days for a permanent role.
6. **T7 Calls:** a 9am call list.

There's a review screen for each High job and a summary page for Standard jobs. Both read straight from the tracker.

**Built so far: T2 only.**

1. **New name:** "2 [Claude] Job Collection" (Task Status row 31, Task Specifications row 39).
2. **Scheduled tasks:** it runs as two tasks, at :07 and :37 past each hour, 07:07–18:37 on weekdays, with no weekend runs. 30-minute schedules are refused (the minimum is one hour), hence two tasks. Push notifications are on.
3. **Lock:** the two tasks share a lock in the tracker's new "T2 Run Log" tab.
4. **Old task:** the old "Job Discovery & CV Production" scheduled task is disabled and marked superseded. Its old specification can be recovered from the sheet's version history (19 Dec 2026, before 14:10), for reuse in T3.
5. **Tracker:**
   1. New columns Posted and First seen: AU and AV on New Jobs – Dark, AV and AW on £60k–£80k.
   2. New tab "T2 Run Log".
6. **ChatGPT and Muse:** their task 2 rows are unchanged until Stan asks them to replicate it (AM-27).

#### CONTACTS 50 job tracker (`1ltzhcjHJyBqOq5t0T1N11wed-w8rH0v1LC-kj822Q80`)

1. **PS Archive tab merged, then deleted.** Passing shot (PS) is a process, not a tab (Spreadsheet Logic rule 48). Its 51 rows went as follows:
   1. 7 to New Jobs – Dark.
   2. 1 to £60k–£80k.
   3. 42 to Rejected applications (rows 221–262). PS'd jobs are marked "11:presumed dead".
   4. 1 duplicate dropped (42 Hiscox).
2. **Job-bearing tabs:** New Jobs – Dark, £60k–£80k and Rejected applications. Search all three before saying a job is or isn't tracked (rule 47).
3. **Ageing:** a contract job (C = y or ?) is old after 2 days without a genuine reply. A permanent job (C = n) is old after 4 days (row 64; chase flag in row 162).
4. **New Spreadsheet Logic rules:**
   1. 49: no work on a job without a tracker row.
   2. 50: the calendar and the tracker agree.
   3. 51: reply within 1 working day.
   4. 52: log every move between tabs in the Change Log.
5. **Column C (contract or permanent):** y or n guesses filled in for 55 active jobs.
6. **Jobs moved:**
   1. 500 (Select Group) to £60k–£80k.
   2. 174 (BT Group) to Rejected applications, row 263. It was rejected on 17/12.
   3. Every move is in the Change Log.
8. **New column: Tier** (rule 53).
   1. Where: AT on New Jobs – Dark and AU on £60k–£80k, inside each tab's table.
   2. Values: High or Standard.
      - High: the top of the pay range is £500/day or more for a contract, or £80k or more for a permanent role.
      - Standard: everything else. Pay unknown is always Standard.
   3. Written as plain values. Array formulas and filled formulas don't work inside these tables.
   4. Whoever sets or changes pay updates Tier.
9. **Rule 54:** never use TickTick.
10. **New columns** Posted and First seen (after Tier), and a new tab "T2 Run Log". Both are used by T2.
11. **Gotchas:**
   1. Rejected applications has blank gaps, and `values.append` inserts rows mid-tab. Write new rows with an explicit range after the last used row.
   2. New Jobs – Dark has a filter. Never change it. A `copyPaste` into a hidden row silently does nothing.


#### ChatGPT removal reconciliation (19 December, new numbering)

Tasks 15 (Dog Walking), 16 (retired Dog Walking) and 18 (Finish Tracker Deployment) were disabled and renamed `[DELETED]` in ChatGPT because permanent deletion is not exposed by its automation API. Task 19 (Collect today's one-off task results) had no matching ChatGPT automation. All four ChatGPT Task Status entries are X and removals are logged on Agent Monitor Logic. Muse remains pending; retain comparison rows until all three are X.
