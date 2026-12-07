<!-- impeccable:design-schema 1 -->
# Design

## Direction
A travel document for two people, read on a phone in a taxi queue. Calm,
legible, one obvious next action. The Argentine flag supplies the only
decoration: celeste, white, and the sun yellow reserved for the primary action
and for today's selection.

## Surface
The header is a sky with an Andes ridge line and a rising sun, drawn in the
flag's own colours, and it carries the trip's state in one line: how far in,
how many events, flights and booked nights. Event cards lead with the time,
or the type's line icon when there is none, and show worked-out facts
(duration, nights, check-in or check-out day) as small tags. In the month
grid a stay is one bar running across its days.

One page. A month grid, the selected day beside it (below it on a phone), and
an agenda of every event. A strip under the header names the next event.

The month grid is the main thing on the page and gets most of the width. The
day panel beside it holds small cards (time, title, place, key facts); a card
opens the full event with its links and actions.

## Color
Tinted neutrals on a pale celeste ground; no pure black or grey. Sun yellow
marks the one primary action per view and the selected day. Each event type
has one hue, used only as a left border, a thin bar or a micro-label, never as
a filled status dot. Light and dark themes follow the device.

## Typography
Bricolage Grotesque for headings, Instrument Sans for everything else, both
served from this site. Labels above values are uppercase micro-labels with
letter-spacing. Times and amounts use tabular figures.

## Geometry and Spacing
8-point rhythm. Cards are one level deep: an event card sits directly on the
panel, with no card inside a card. Touch targets are at least 40 px on a
phone.

## States
Empty states say what to add. Errors say what happened and what to do. Delete
is undoable for eight seconds instead of asking first. Without a connection
the page shows its saved copy, says when it was saved, and hides the actions
that would fail.

## Motion
Border and shadow transitions only, 120 ms, and none when the device asks for
reduced motion. The day panel scrolls into view on a phone after a day is
tapped.

## Responsive Behavior
Above 900 px: grid and day panel side by side. Below: stacked, with the Add
event button fixed to the bottom edge. Below 640 px the grid shows a bar per
event instead of titles, and the editor becomes a bottom sheet.

## Accessibility
Every control is a real button, link or input with a label. Day cells
announce date, event count and holiday. Arrow keys move through the grid.
Focus is always visible. Text contrast meets WCAG AA in both themes.
