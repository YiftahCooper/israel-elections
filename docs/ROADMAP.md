# Later: features, checks and additions

Work that is agreed or proposed but not part of the current round. Each item says what it is, why it waits, and what
would let it go ahead. Keep this list current: add an item when a decision says "later", and remove it (with the
release or commit that did it) when it is done. Known faults that are still open are also disclosed in the data-gaps
register (`docs/data-gaps.md`).

## Checks and known faults

- **MK history: the "N places short" count.** For a candidate who was not elected, MK history says how far below the
  last seat they stood. The count includes every candidate above them, also anyone who was elected but did not take
  the seat, so it can be one or more too high. No case is known on screen today. Needed: a check over every stored list
  that compares the count with the candidates who actually took seats, then the fix.
- **Facts no outside source has confirmed yet.** The audit of 12–13 November could not confirm thousands of stored
  facts because several official sites refuse automated reading. The page collector (a browser extension that fetches
  pages from the owner's own browser) is meant to close most of this; each fetched batch is checked against the stored
  data, and the register is updated.
- **Early governments: what is still open after the faction count of 19 Nov 2026.** Meir's government of March 1969
  has 106 members by the Knesset's faction records; Galnoor and Blander count 107 and list Mapam separately, and
  their worksheet would show which extra MK they count. The General Zionists' exit of 25 May to 3 June 1953 and the
  Progressives' of 13 to 28 February 1956 are shown as dated steps only: the day each took legal effect (the
  resignation letters and the government's notices) is needed before either becomes a snapshot. Mizrahi's membership
  between Pinkas's death (14 August 1952) and Nurock's appointment (3 November 1952) rests on one report of the time
  (probable). Government 13 (1966): the Independent Liberals' and Mapam's rows are probable; the Knesset's faction
  records show Moshe Kol as an Independent Liberals MK until he became a minister, which may settle the first.
- **An outlined seat hardly stands out in the dark theme.** In the dark theme every seat in the seat chart has a light
  ring, so the outline that marks a seat a list gained (for example Labor's fifth seat in 2022) looks almost the same as
  every other seat. Found while retaking pictures for Round 10 Hebrew (13 Dec 2026). Needed: an outline that differs
  from the ring in the dark theme (thicker, or another colour), checked on a phone.
- **Phones never explain the outline in Compare.** Compare's line that says what an outlined seat means is hidden
  below 760 px wide, so a phone user sees outlined seats with no explanation. Found on 13 Dec 2026 (Round 10 Hebrew
  pictures). Needed: show the line, or an (i) beside the seats, on narrow screens too.

## Features

- **Votes against one's own government.** Show when a minister or coalition member voted against the government in a
  recorded Knesset vote (for example the Defence Minister's vote in 2023). Waits for research into which such votes are
  reliably recorded by name; votes that did not defeat a law are hard to establish. Research of 16 November found named,
  recorded dissent for selected cases (Chikli, the citizenship law, Gallant on conscription, retained-profits taxation),
  not a complete census; the timeline already shows the votes in its data (Standard if the government lost, Expert if it
  won).
- **Election-law eras in the Coalitions tool.** The tool applies today's law to every election for release 1. Later:
  each election's own rules (the required majority, the investiture rules of each era).

## Layout and settings

- **One-row top bar on medium screens.** Between 761 and 1399 px wide the top bar takes two rows. One row needs
  something taken out of it, which is a design choice for the owner.
- **A shared scenario never overrides the viewer's own settings.** Opening someone else's scenario leaves every
  setting unchanged (tested), but the scenario still shows joint lists the way its author chose while it is open. The
  viewer's own setting should win.
- **Colour changes in Settings.** The Colours list can name another election whose colours were changed back to the
  official ones; resetting another election's colours from Settings takes effect the next time it is opened;
  recolouring a saved scenario marks it unsaved, although colours are not part of the result.
- **Formation dots on phones.** On After the election, the dots of a government's formation name their event on hover
  only; a touch shows nothing.
- **Registered names on the Overview list.** The list composition still writes "(registered as …)" in brackets; Party
  history already puts the registered name behind an (i). The same rule should apply on the Overview.
- **Exact values by mouse with hover popups off.** Mouse users reach the "Exact values" switch in the note that opens
  when the pointer rests on a figure. With "Popups on hover" off, clicking a figure opens nothing, so the switch is out
  of reach by mouse (owner's question, 16 Nov 2026: "Why don't mouse users have this option?").

## Before release 1

- **Let search engines list the site.** Until release, `index.html` carries `<meta name="robots" content="noindex">`
  because the site is not ready for use (owner, 19 Dec 2026). Remove the tag and `tests/noindex.test.ts` at release.
- **A full review, screen by screen and level by level**, by independent reviewers, as a reader would use the app, on
  a phone and a desktop, in Hebrew and English.
- **How "probable" facts are shown.** Count the facts still marked probable, per screen and election, and let the owner
  choose: keep today's wording, or show them plainly with the source (book and page) in the (i). Few dozen: keep as is;
  hundreds or more: consider the plain style. Decided by the owner near release (16 Nov 2026).
