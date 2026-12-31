// =====================================================================
// MARYLAND UNITED FC — GIRLS PROGRAM PARENT TRAVEL GUIDE
// SOURCE OF TRUTH for the site. Edit this file to update the guide.
// ---------------------------------------------------------------------
// EACH EVENT
//   confirmed: true   -> green  "PARTICIPATION CONFIRMED" (on the ECNL/Pre-ECNL accepted team list)
//              false  -> grey   "PENDING CONFIRMATION" (applied; not yet confirmed — e.g. all ECNL RL)
//   action: true      -> red    "ACTION NEEDED" (booking/flights open — see guidance)
//   travel: 'fly'     -> shows the "begin booking flights" guidance when action is true
//
// GUIDANCE BANNER (auto): unconfirmed non-action events tell families NOT to make
// arrangements yet; confirmed fly events tell families they may book flights.
//
// EACH TEAM (inside `teams`): paste booking link into `hotelLink` when it arrives.
//   playerRooms = roster size (one room per player/family, from Playmetrics).
// =====================================================================

export const CLUB = {
  name: 'Maryland United FC',
  program: 'Girls Program',
  season: '2026–2027',
  title: 'Parent Travel Guide',
}

// ---------------------------------------------------------------------
// CENTRAL TEAM TABLE — roster size (from Playmetrics) + head coach.
// Rooms needed = players (one room per player/family) + 1 coach room.
// Every event reads from here, so update rosters/coaches in ONE place.
// ---------------------------------------------------------------------
export const TEAM_INFO = {
  'U10 Red':          { players: 11, coach: 'Andrew Gillis' },
  'U10 White':        { players: 11, coach: 'Clarissa Kirsch Downs' },
  'U11 Pre-ECNL':     { players: 13, coach: 'Steve Campbell' },
  'U11 Pre-ECNL RL':  { players: 14, coach: 'Andrew Gillis' },
  'U12 Pre-ECNL':     { players: 12, coach: 'Steve Campbell' },
  'U12 Pre-ECNL RL':      { players: 13, coach: 'KJ Davis' },
  'U12 RL':           { players: 13, coach: 'KJ Davis' },
  'U13 ECNL':         { players: 18, coach: 'Darrell Gonzalez' },
  'U13 ECNL RL':      { players: 18, coach: 'KJ Davis' },
  'U13 RL':           { players: 18, coach: 'KJ Davis' },
  'U14 ECNL':         { players: 17, coach: 'Scott Villagran' },
  'U14 ECNL RL':      { players: 17, coach: 'Darrell Gonzalez' },
  'U14 RL':           { players: 17, coach: 'Darrell Gonzalez' },
  'U15 ECNL':         { players: 16, coach: 'Scott Villagran' },
  'U15 ECNL RL':      { players: 16, coach: 'Sara Butler' },
  'U15 Premier':      { players: 16, coach: 'Clarissa Kirsch Downs' },
  'U16 ECNL':         { players: 19, coach: 'Harry Canellakis' },
  'U16 ECNL RL':      { players: 19, coach: 'Win Puffer' },
  'U16 Premier':      { players: 17, coach: 'Clarissa Kirsch Downs' },
  'U17 ECNL':         { players: 17, coach: 'Matt Dwyer' },
  'U17 ECNL RL':      { players: 16, coach: 'Darrell Gonzalez' },
  'U18/19 ECNL':      { players: 17, coach: 'Matt Dwyer' },
  'U18/19 ECNL RL':   { players: 17, coach: 'Win Puffer' },
}

const NJ_BOOKING = 'https://book.onlocationexp.com/ecnl-boys-girls-new-jersey-2026/team-members-booking/'
// PDA Girls Invitational (Nov 21–22) — On Location / Anthony Travel per-block booking invites
// (from the "Book Your Room" emails, Sep 11). Each link is scoped to one team's block via its
// TEAM CODE — codes use a DOUBLE dash, and note PDA--O9 / PDA--O4 use the LETTER O, not zero.
// Help line: (866) 386-0059.
const PDA_BK = 'https://book.onlocationexp.com/pda-girls-invitational-2026/?booking=0&team-members-booking=1'
const PDA_BK_T7 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzNzUiLCJ0ZWFtX2NvZGUiOiJQREEtLVQ3IiwidGltZXN0YW1wIjoxNzg5MTYyODE4LCJyYW5kb20iOiJuRnFFeWJldnpOM05ueEhEIn18YWJiYTRlOTkzOWUyN2ViYWM1N2Q5YWMxZmJhM2U1NzM3ZjZlNTk1MTQ5ZjBlOGNjMzRkNjg5YTA5YWY5YmU0OQ=&team_code=PDA--T7&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjU4'
const PDA_BK_U8 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzOTkiLCJ0ZWFtX2NvZGUiOiJQREEtLVU4IiwidGltZXN0YW1wIjoxNzg5MTYzMTAxLCJyYW5kb20iOiI0blBSY0VsdGIyWGVKT1RaIn18OWUxMWY2ZmU3ZGM3YTNkMGFiZmRmYjA5NDIwNGRlMmNkMDQyOWY2NjgxMzljNmNhZmRjNTU0YThmN2M3OTBmMQ=&team_code=PDA--U8&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjU5'
const PDA_BK_N9 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzOTciLCJ0ZWFtX2NvZGUiOiJQREEtLU45IiwidGltZXN0YW1wIjoxNzg5MTYzMjUwLCJyYW5kb20iOiJRZW9OWXlpdXMxMzh6Z1VKIn18M2IzOGY1MzAyNTlhMjdlMmNmZjRmMThjYzBlZDE4ZDBlNWJkMGU2MjAxN2U3NDM3NTVlZmM0ZWZhNTE4YzMyYw=&team_code=PDA--N9&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjYx'
const PDA_BK_O9 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzNzMiLCJ0ZWFtX2NvZGUiOiJQREEtLU85IiwidGltZXN0YW1wIjoxNzg5MTYzNDQwLCJyYW5kb20iOiIwdFY3V29RSnh3YjVQQTFhIn18Yjc5OGNmNWM4ODU1ODM2NjMzNTg1MjFlMmNjNmYxZjA2NGQ4ZjIzZTcxYjU0ZDhkMGM3NDU1Njc3ZWRmOThkMA=&team_code=PDA--O9&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjYz'
const PDA_BK_D9 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzOTUiLCJ0ZWFtX2NvZGUiOiJQREEtLUQ5IiwidGltZXN0YW1wIjoxNzg5MTYzNTk4LCJyYW5kb20iOiIxU2xnbGdMZGRwZlRrT1pyIn18ZTUxYmVmMmE0ZDExMjcxZjVhOWNkNDk3MWIxMTVjZDhhZDNkNmE5YTE3OWU4M2EyM2ZlNTI3ZTMyODkwZDFlMA=&team_code=PDA--D9&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjY1'
const PDA_BK_N6 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzNzciLCJ0ZWFtX2NvZGUiOiJQREEtLU42IiwidGltZXN0YW1wIjoxNzg5MTYzNzY4LCJyYW5kb20iOiJLbmRUR3NCeFJqOU5jS1lIIn18MjZlNDBjNTQ2NzgxODVhMjg0YzZmNDczOTM0NGZkNDg3YzI0Y2NjMzVkODM0NjRhYTFiZTA0NmQwZjM4YzBmYg=&team_code=PDA--N6&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjY3'
const PDA_BK_J5 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzNzkiLCJ0ZWFtX2NvZGUiOiJQREEtLUo1IiwidGltZXN0YW1wIjoxNzg5MTYzOTMzLCJyYW5kb20iOiI1dHhnRTFVaEZqQTB2RHRiIn18YzZjN2Y0MTAzMTliMjE4NjdlMjA3MGEzNGE1YTM1MzIyODY2ODdmZmQ1ODgyMjQ3ZTI3ZTRiYmVkZDA0YjFmMw=&team_code=PDA--J5&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=NjY5'
const PDA_BK_K8 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzOTMiLCJ0ZWFtX2NvZGUiOiJQREEtLUs4IiwidGltZXN0YW1wIjoxNzg5MTY0MTE1LCJyYW5kb20iOiI5ZXRFeEd2NFNtNE1oM01qIn18YTZhNzc4ZTE4Y2FjMzAzOGU0MDBiNjZiM2Y0MGYwMWUwYmIwY2YwZWFlOGEzNGRmODhmOTRkMzYxMjViMWIzZg=&team_code=PDA--K8&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=Njcx'
const PDA_BK_Z2 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzODkiLCJ0ZWFtX2NvZGUiOiJQREEtLVoyIiwidGltZXN0YW1wIjoxNzg5MTY0MjY2LCJyYW5kb20iOiJiSElWNlJRZmVJYmV4eURQIn18YWM5Y2RhODE0ZDIxYzJlNjIxN2RiMzVlN2NmYTA2NDc0MzljY2I3Njc3NjFmYTM1OTllNjA1MTJhZjBhYThlMQ=&team_code=PDA--Z2&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=Njcz'
const PDA_BK_D2 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzODMiLCJ0ZWFtX2NvZGUiOiJQREEtLUQyIiwidGltZXN0YW1wIjoxNzg5MTY0NDQ3LCJyYW5kb20iOiJhUGVkZ3huQmVVWmZ6dkNwIn18MjJjYTIxZjkyODExMTBmOWYxOWFhNmVjYjc4ZmFkNDAyMWFiZmFkYWVjNDNmNWFiMmYxNzE3ZmRlMGJkYjQ2Mg=&team_code=PDA--D2&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=Njc1'
const PDA_BK_Q7 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzODUiLCJ0ZWFtX2NvZGUiOiJQREEtLVE3IiwidGltZXN0YW1wIjoxNzg5MTY0NjAxLCJyYW5kb20iOiI1cnJwQ2JWSGhpZ0xKT1NQIn18Mjg2NjYyZWE4ZmYyNTVkOWExMTYwMjdjNWNhMTdiMTIzMDIyNjQ5NmNlYWNkOGU0MGQ1MGQxODNkYmNiOGI1Yg=&team_code=PDA--Q7&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=Njc3'
const PDA_BK_O4 = PDA_BK + '&team_invite_token=eyJib29raW5nX2lkIjoiR0RMUkpQMTAzODciLCJ0ZWFtX2NvZGUiOiJQREEtLU80IiwidGltZXN0YW1wIjoxNzg5MTY0NzMxLCJyYW5kb20iOiJ5UGlHaW84c3VjelZQaExqIn18MDRkZDBlNWJkY2NlOTMyNjMxYzc0NmI0NmMyNDk3NTBmNjlhM2Q4YjVhYWRjZDgzMTkwYWM2NDA2NGUwNGVhYw=&team_code=PDA--O4&gdlr-check-in=2026-11-20&gdlr-check-out=2026-11-22&email_identifier=Njc5'
// Field/venue for the PDA events in Somerset, NJ (from the ECNL NJ team itineraries).
const PDA_COMPLEX = 'PDA Soccer Complex, 1 Upper Pond Road, Somerset, NJ 08873'

// Pre-ECNL Carolina Cup (Wilmington, Oct 3–4) EventConnect room-block booking links (Jen, Aug 10).
const WILMINGTON_U11_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFakjlA1Lkc0sUnTH13iWurCxmUGjpZ77E2WigXxn8abJk5lQ39U8KA2sRjGB76Z5qVijYtpKG88Re7TnkJkEdyXDB0PDQ2rMtEPJ6Gtd-2BneIvukGK6xA9HVZOlAWd1fWUHpUIX8jbFXYhzaxdqEqcji-2BqUNs55G73-2BWE7Mxlwaz0D8hhWKw-2BuDQCcep-2FhBy3EmFkkWxgoikVNx5WG4Npfk-2Fx7C1YPIzogaWVhoJO3dQHYJ02zPdPhJS-2BmQtVGMGtko-3DXBuh_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKTCsO0mGpLlQe4Rsf89l3ru8kJ2aW2NBUPlqeqKyUU5YlAf1DSzRo5H2D3lDaT5HWh6Wx5qnK4lEZLITD1njdrLl8tMmFBEK7VRP3MiNpvpzVFlbdqYQGM4PT8YrLh5D1Ee0imIR-2FsHisgq7A5z6VzhqmHvRflBIVOqbbNyAAcFEm4KRZUk1jPvSMOjDPNmOGsLv1kUCws-2FV5Tx3c4-2F-2FBu-2FaRZRYc9En3eiyPjTKSFf6d-2BrHLXPiwY-2F7BpKEcQk2qCeLMBKehuTCkXQ0n1w1Qo-2B5F5lPJxnr2Y86KUBDv8fqyiomtNaB-2BbKq9DXm6MtivPkKgQ72JTYmAJpqO82rtP-2BNdtzQ8xR6b98X8EqjFlAA'
const WILMINGTON_U12_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFakjlA1Lkc0sUnTH13iWurCxmUGjpZ77E2WigXxn8abJgYuAmiN5Vg2a0-2Fg0wed9XYrCsBUDTef5nXTDOUX4Tpw18drltjTzSE2O02BIw3uDjnqbjxic89yAA3oRSOjuRV0Vr7iDrQqWndZCI2ti-2BnbIdWwCov-2FtR8Hz9Ml5ZdVdozQpANWI1-2FGoY-2FqQAliZYGOyg-2B1k7yM3VcJ1FqLLfL0P9vEKG9VgaMgeU8Rw-2BowkTdYXl7xZPR7-2BQjoxwwdRII-3DdGSO_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKTCsO0mGpLlQe4Rsf89l3ru8kJ2aW2NBUPlqeqKyUU5YlAf1DSzRo5H2D3lDaT5HWmpw5FpSoatHe3OdinmarI-2Buo-2FkAUrWHs4Qj5NjUIbbNJOwxicI4IfHputLUxOZIN9mS-2FDehbmcPzo1kgpdpmLoIH8gla268Hrd5ZOvezE9f00TnAnWQjaPUpPIx8bkD2qhDuBmZ6-2Fy0YB1MBvEq0xWlf4azKYogVhaNhbWyHig0cdGKHtY9eDF8tot-2FEv9qdGHBmC81pIWsbUUm9PMLjIhhrDgeiE46JP41TUwIcKnU7o-2BqluDsa7h-2B54P-2BQBJ8mG6p8A7-2FafyoIVSSy1Qruo8B0-2FbewZqutQRNUdOQSxDX'

// Pre-ECNL East Coast Cup (Richmond, Oct 31–Nov 1) EventConnect room-block booking links
// (blocks created by Jen, Aug 31; booking open until Sun, Sep 6 @ 7:00 PM).
const ECC_U10_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFavKojd8IFN6IHmQoTChTGTZ4UmRrgOO5-2B6Illhi54UqrxTYh31hOy4B-2FQHo3nmTd8mcI0ex1CExU5OvZB593hJOS6OiyMXx7rzw8OH70yTDyo6HuhBmnC5iB1oNc1AAOqMykVDvHRFpiL5ldnF-2B7GwZjn31u7uJxpKPGkwpIi1KyQmPEPSOwVHwmG9ipnTsAiUN9BiV6FT5WaQSR7Z2qGOBtsXJgGlyeGNCRZslMsjtOtABPTOJluW8xtvlniAcb0-3DsMzx_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKfLSROQg5VH8jzWqkSWGm-2BU9R27ldh3u2hpjNCQvTRmBIhi8g7lu16ejLVRUUy3INTuzup6QikLSl2FIzB5hKmpzzWBdq3HAzcxvUOYDT29tg9wLCrBcYuZvbvlE1OCLRbOnDYkIeSqrTNW5vKP0BdkVARgEeqUaSkhqmPXYssMrj62TzW141G05VYMwHR0DJr7BmEuGDLkbFvDxFlahzjTNVYXsmVvR3GDn1-2B8POVjX7Nh6J8F0Ah85azvbYxOpQBYL9QLS2TUpJ27lgsKW5G0g-2F462E5wU6ibz74JA4HFF8TFYgCEZJUwBr8OvUBQgz20L5HT3pt6liLIm2bCaSO4IafMrCRsu-2BQvbwnJx6hP8'
const ECC_U11_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFavKojd8IFN6IHmQoTChTGTZ4UmRrgOO5-2B6Illhi54UqjTW7D0AHgYOC50Q9dyo6GIKLO5kdoebLk96lGT1sBq05wrTEOApcHdwkZFHlrexWMpYhWgZnT2AiXuU7Yt6NUUAVktHeyPchpYKybB8RjP3LWTt-2FTc19hMfqXMFZMr5GJjGnlDK4vCOqgntMjKFctz11JEcUNAACctrJ8OS-2FD3-2Bt0M6-2Boh5RETOWdXa8g6F4BGMCb6V5W4wx-2FtoW-2BypPEQ-3DDVom_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKfLSROQg5VH8jzWqkSWGm-2BU9R27ldh3u2hpjNCQvTRmBIhi8g7lu16ejLVRUUy3INdIDTkOE3RROrOKEiIIZKMR4JbZhlqtxTLMBBYlwrRqt-2BJcPct6FI0dU68IFuSt-2FK8EcrVQI9mGZlnyC7-2B9lVrvHY9WBWJ1OcXyWizMuGnCMyvGcsw0nYs403lJ9-2BHmoF4c3966ToUhuRlwUXVz1Vjsnwv-2F-2FwoQnD9OMBzwe81BgPm3hYUFUglE-2BrsWzKpkFlfrOXMpP8CSXSZxttpQ953JrqXNanN3YBxqMYZWqJSWOExU4au4VkPnIT1J6bBmSUwgR1DOxpIf2Gjw8q-2FLR0XPd2VjBMX8zLCwDgXjhB7YU'
const ECC_U11RL_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFavKojd8IFN6IHmQoTChTGTZ4UmRrgOO5-2B6Illhi54UqjZaTgvXR546AkiUOQ3q38rUeSz-2FroSiwZ5olQLwcaMZtbtaORW-2BDElLMgappa4K0vKXmEWpKaiCv-2FZ0Sp1rm9Sbek3FSEquBFJ-2Fg6cnsEteTjQlywyALv9txq7VdqOk27NLXCfKLtU8LzxI7KJduWyynyEzM47U-2FHB19cTaZNPp41hFtaE2jWF79ZGL-2BRm2h4cwDqZ8UEaVUl2FcJ1V2O8-3DwQPr_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKfLSROQg5VH8jzWqkSWGm-2BU9R27ldh3u2hpjNCQvTRmBIhi8g7lu16ejLVRUUy3INVXB5J0LCjd2O12bZZ0yt74TfrLRkMh87dEkna3Rniv8flf8u79sd7OFzLi5hJJ8O0pxODlE6nwMN4PPdqJXfOi4k6prlwC6hI2kyq6vN9T1tG-2B4Dc6X-2Bmy3iG2ytZhEitSqMoInIjqaTXw6l0-2FvD3Dme7uTbB6w9KK5ZkZNb40fDVbVBIb31iLlrgQ-2BTHmiqwkJzJ-2BCeeK6uoBcog-2BjBAZqFlwOKsVhkH4EKUYmY3Ek4tika-2F-2FfBjyGFxlClFCYc59oqqetYRZKoVozX2rMHFs-3D'
const ECC_U12_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFavKojd8IFN6IHmQoTChTGTZ4UmRrgOO5-2B6Illhi54Uqtb-2Fa7M4TieFZVvcPfONBVWC56O6UisLr3lDJVKeY6WIQmw7utaeFgfbUZWO5ujlyS-2FRCl0Ezg9dBlO56qFqsqoNKt5lKCfvwkdSQ2-2FZ8auKfGXhG9qA2EnYPcdpoXfoN3nJaHb2gUZA-2Br0UjJH-2FxxqUv7ngsTIv-2FGt198LhEQrza-2Bmi1-2FLsCOBoZWWtQPy-2BG9-2Fvp3yeuSvyHhN15o61AQE-3DeWTD_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKfLSROQg5VH8jzWqkSWGm-2BU9R27ldh3u2hpjNCQvTRmBIhi8g7lu16ejLVRUUy3INU7fJPQojIL3cCO60oGBuFWkv33kVTkcwZnde1sP-2BWSBD6vH4DQtb6C7wbxpSfR0QZFxxHS1zcprM9QYW2nnftcBg66kzQ3-2FWIoEDcRwnVWpGrl0gJfBeJyuY2d-2FlDXeQ3mC1ttYphaP7J56WBmrolxrQnpUxbJ-2FEZx0-2FEqBMqaYClWnrMz-2FLYEcg5uK0YcFX4Ou8DhFnhsyYZIWZd1782IZqEKIwsHC2GAFVPB3fH7v4iihYYuwXdjEjm06zhPqavgXHhc-2Fz-2BIXG16vQ3QlJCA-3D'
const ECC_U12RL_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFavKojd8IFN6IHmQoTChTGTZ4UmRrgOO5-2B6Illhi54UqmpzHuDVozMM4r-2FTLVK71TITEMK-2Fy6atqekNrz1-2BqRpcSInmYsq8XppRDvWsw-2FU0mgjahaPQt-2B1b9wIdvQ4nZ3AV7Ap8rxRlSKULIkwAMLcr8y7yeHseg1B4kMpWSmDr9xGsOyT0TCrSld5imPyfDs-2FjxoqD0-2FAoVDzEE6gGGmm5OAh2UP9RKP-2Fm-2F7p0X51X-2FyIdFrLC7oaL3LTEO9e9x9o-3DIKhg_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKfLSROQg5VH8jzWqkSWGm-2BU9R27ldh3u2hpjNCQvTRmBIhi8g7lu16ejLVRUUy3INZ5McI2A-2FJIzi4fdYgObPFEqbR-2Bp-2Bfy-2BowT4slWnhuLfAFnLvtDmKha23AqDghYT3p1JqHhWsxLwWOg896dF8Tg0xWXijxrRNvObOw9IkmHllxh7AwTNRPqSMzdUEbv2UGhS5syaTa-2Fb-2Bo473UlLQ5nKb6A32lP-2FBqG9AHWBIw16TUmHwfbIoyTDwl-2FIk08Y-2FBXraqieJmL9pQZ1Fzot-2F9nisxXXkvfXY-2F0myfhlwwLHr6UFvXg4z9H9VYcHFbCd1cOp7-2FMRGGMVwtc9lvnCYmY-3D'

// ECNL Girls Florida 2026 / Orlando (Sanford, Dec 5–7) EventConnect room-block booking links
// (blocks created by Jen, Sep 24; booking open until Wed, Sep 30 @ 7:00 PM EST).
const ORLANDO_U16_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFYFmZoJkQ0lU1VEPp6QkVyzHQXNpOjMFDz8i76FpTDGkRykh-2BZlDOgMI8RAXrnpla5ph4TlIbVWL1KcbrKbidHt8aajsOewu5NGovp9-2FDgccZntl91q-2FprStIwwnoT-2BlhPy84btfiUPnK7NodpRIlUxsuCik-2BSA1ndmHR2BoihW-2FAoSpyKSxoUFoSr03kuhcHN8kBa0qq5Ga6PTUCD1rTqtdinOgz6v8fLGOpfW01-2F8hkyr8w3u9vy29ZFlPwB48Sw-3DsjR6_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKbQbCYoRC3sY7cEBnhEroUM6QrQ-2BS-2B41xut4jDBm9OkXxZk5sRHzkV0Lfi449cfCL9Uv9e-2BtvpA4QRWa9EtrBXuJTaMIfe2eaxM03QIftOimyD-2ByMiBJ41MnfZnXf8C-2FvMUhqBKG-2FH6vWPDlbfzqM-2BqaJu0qYdyrxTx8X88VnSXBE-2B2nLnwwUmvr2XA9p12CciDXe5U-2Fcw5Izn3yFZ-2B1m3rgx6D-2Fizw6Rz04lJDyHa-2F7VVFtmvFw2nVCXL079HZr46BC9HAVkouP2BZ8q8bDl-2BlgQWe0LcSkfSkjAsk2bmWLwDQgEXFG19BRb4KC3EWTXuLSlwbT6vGaD0Pk0a-2BCvhY34YtnERUb4sUk5gxjSeGr'
const ORLANDO_U17_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFYFmZoJkQ0lU1VEPp6QkVyzHQXNpOjMFDz8i76FpTDGkW0-2BOnlWyiN9BpovFh2iQrDfU9dJXurnWunLHLjGXnfTuaH5ZeoZ-2BKQBf1r1Yyvuae16f1C33aTxCbuu-2B-2FwbH4Fy6WGR7oKR1YQNU1WUuRgbkqoNaqgMjehs47QiywxGkZowMZvhG4UObeKYxu9Ijj77zT8vlX5x1rtowyveAX4FmAch0dn9vNToB0dS5xkpSEE4qDTiQmwQBAgrNJ9IILQ-3D6Vuc_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKbQbCYoRC3sY7cEBnhEroUM6QrQ-2BS-2B41xut4jDBm9OkXxZk5sRHzkV0Lfi449cfCL9yMTfUtKIc-2B7BCRhtFKsfYkjYSWYAeGSmZwgS6q-2FMAavqYZ5O8TsycMxiZc2lUL20I8n8DDsMTLYyf2CT8UzSfka28qX4-2Fjda7BgJ08PBTjuYLz8uv7r9ss09Eav2b9Sz45JGIpEBAD5W0-2FoCaDYIL9rWNOSyYRDDZ7zMK70Zax7ahLY4W4bCFbplsiEWwsk8nPFUBdU7o9cBL2WWDsHT4Y72NtJEEsVoDQ97tzs1-2Fl9N3R3wgIRCRdSJ-2BDzJy4ib6104QE62x4t0QChOyuGu9X1GFKYH6E9mjsku3CtvXs'

// ECNL RL Girls Florida 2027 / Sanford (Jan 8–10) EventConnect room-block booking links
// (blocks created by Jen, Nov 5; booking open until Wed, Nov 11 @ 7:00 PM EST).
const RLFL_U17_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFbylQSmPhWGIjS1Aqd3acJN5EwdtFOWxhRqThvt5bT2XfX0Dv-2FcC59dBDA5LD7AmApfJ26KD8Rp5Qmw2Xb5fViiWtReMXJkaX6uB0FP1hr2DrhpfKcXJ56C9bw6CqON4WpN0fh-2BuADnT4ysWdNOUETH5SFW7SX7Yn9RftVSAZB3xTV0Ylk05fpcnzGQRrINIpps6dnmwWDaVcXKZv1mGaUesUo-2BiGYV6RaXgsXoGWpsHrEiUrFvOK2zJUgVUMGFzXE-3DrzTG_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKcM3A0HXAIGg0zjhh9573KtWknO95nVP-2BpG-2FrJwa3PiOCnF44yg5d9DFqiWtC8IK-2F4cm1FUYYIE-2FgN49zIv4UFi9Ye7Fq7nk8NsZ3MpKVymdUqfIw9rjyEJe8TSL3tIbU6o83sICflNDr0js7HA7OJbbekWpZ1oT4lj1DLmrv-2BCVHs4YLCDmn3UhtV-2ByGn-2FGa0d1-2BwSqxoXgoChf0LkktdBVRtyDu2AprMae4UgkYzGOAtvohmDdHPZ4bnKZHCqb8hxgMkGqeUPHwjKllReacVCC1VRkPrBmpIiCLyDW76kIOI9x8XPP9DO-2BP57njPH03HczTAphuG9WDqRtR5qL6cMlkU3z1RNJ7RQETxYnCIYp'
const RLFL_U18_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFbylQSmPhWGIjS1Aqd3acJN5EwdtFOWxhRqThvt5bT2XTxhtaf2Q8RFjES3d9-2BFD5DA5GfUashs0C52xCTvm-2BZ8MBvGitDQNIwxPA5Q8y3o9K6D-2FbPJHs-2BMuA6CqoGOdIPqBX97i7gREQ3ZN8YbyS8MH0s8vjxROfhakiA5NVqBPiZ8I0lXJ015Hk2l82-2BdOGjLX-2F3tdVz1ItI51NifQIBRsDp-2FM277jB0Y7JVoADg5w20JnRSDvjIHU71mGnJnHLY-3DEPAM_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKcM3A0HXAIGg0zjhh9573KtWknO95nVP-2BpG-2FrJwa3PiOCnF44yg5d9DFqiWtC8IK-2FyJYARnKwP3p3YA4D7JOKbtdQDi6LzLJyJL5CCjvmlmJrb3FxiKUNEM2xUn34HRp2LzHu-2FhQNkyBTq4hTwgTPDwu2TkKAkTMDNC456PYuTAadtSPgZ1UM6sW2TLT4GAqbZf2azHCotVf1h90PL83m-2B4Z9Dwo41ArTlHbgsIpJ96Y-2B-2BD3GO0AIEKGlxan2EB8MMVZ72ycV21LIY2zPkzHHH4gNWphgzzlBvkFzBu6Dvp9a1fkU48d9SKVkjiruwLkH18vyfUiELpWtrtDHyNdFRk-3D'

// ECNL Girls Florida Winter 2027 / Lakewood Ranch (Jan 9–11) EventConnect room-block booking
// links (blocks created by Jen, Nov 6; booking open until Thu, Nov 12 @ 7:00 PM EST).
const LWR_U16_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFaG470j8NwbRSvI7crdBzANGR1n1vlaiqHtDUgmfOE0gE2PNAf7a-2FLNM7WnvRJMQ66uMGvXBo6hXJ7uMStju686fHmfXhX-2B8-2FjyqjaT4XSSVEIEYrWaDQUJj-2BT3wQ1lethu-2B5sQd6GIggTkKQY6gakls55MFDQ3GcLTJzmsLsnRYunpPG7LMckUZ-2FeT9dUz18d-2BAC4qrNUer1VA6Gjyoyb34pVx-2FA4C-2F2J1dR-2FJl0OJB3us5Zd3oph2i9R4v2x-2FMqU-3DF-Rb_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKaEt9FblspgF3-2Fl0TFh-2FtaxZ7fQPlYT-2BG0n6LvIYDurjxpB4SA8aQaUjpMBN6yGohmTwxpRsV9eHi6yvR0MzM7Hw-2Bgk3dbH0NnzsnT1mBy8sLruMUQatjzCUysCCYfGAx5Gjy7UZf2-2FhxQ7e9B-2B1CCa33ni6THGNetzglUZnbY3inkk-2B24FsdjG3U5RQEq4YtACiuKDn1Gg61AUBqs5SrQtHjU4PLbNjNN2YvpPWlc1KCVsFn4-2BENZCLI5LDT2ULulAvDoaJm9U68a8aMf6-2FEsoxKnLUs-2FR1rHj6br9ROioxGGRCAjNVzUQBrrFYVfnjlewR0hRigDn4XXPbAgvL7knRCkVWqWj5WnRrgWb8lucn'
const LWR_U17_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFaG470j8NwbRSvI7crdBzANGR1n1vlaiqHtDUgmfOE0gPEUkHu1tpVouysXC1tfRD0i5BHZ3RAobq9BiEAdyczJm0p5CKa1Kqulqi8RJ51Aj6omUFdo5ldbAoeeUzYbLaZRzAn4vjUHi1ybRH-2FBf04B2D6eQ-2F66i0sRQ-2FMjIGRwbbdFcvesXLs8RXOUb-2F53WHCdtUCN9HTUZ2Tk5MmvbRBOJmxqciXnN7XLLjmvt3PZ-2FTdrYQVExbiXDwZ4e3ZvflE-3DJAtC_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKaEt9FblspgF3-2Fl0TFh-2FtaxZ7fQPlYT-2BG0n6LvIYDurjxpB4SA8aQaUjpMBN6yGohnInxCWbNd96bEm9-2BZ85UyJoyXjE-2BP6hra4laR-2BruNcOHMBFMiMaygtoZ-2FIv6JH51H-2F4TMnbD2pSR2RXS0jLloCAp8C4yrZv647Z4WK64m2lV-2FWlkFvjJQgvWI1pNt2yMQ-2BSJdINqMWacZKkGENu43aVHVK12xbu6RYDdM2ddEY-2BrR8GkGbFn93GxfdqjY1eVpNO0SeCY-2BGDTyBT8Ig3xOKDLAEBCWPTSyeUQvmH275cOOmcqSJgfH-2FUE7Z5HDFXeum19iASak-2FSZdWYVGbreGt3iMWF0zhd66Hl7Ieg2-2F-2Ff'
const LWR_U18_BOOKING = 'https://app.eventconnect.io/events/45586/hotels?registration=2388677&hotelContractId=313902'
// Florida Winter team blocks still open (Jen Pagliaro PlayMetrics messages of Nov 27; links resolved and pages read Nov 28)
const LWR_U17_FAIRFIELD_BOOKING = 'https://app.eventconnect.io/events/45586/hotels?registration=2388676&hotelContractId=313713'
const LWR_U16_CARETTA_BOOKING = 'https://app.eventconnect.io/events/45586/hotels?registration=2388674&hotelContractId=324497'
const LWR_U16_CORAL_BOOKING = 'https://app.eventconnect.io/events/45586/hotels?registration=2388674&hotelContractId=324485'
const LWR_U18_STAYBRIDGE_BOOKING = 'https://app.eventconnect.io/events/45586/hotels?registration=2388677&hotelContractId=364561'
// ECNL Girls Florida Spring 2027 / Lakewood Ranch (Feb 26–28) EventConnect team block (Jen Pagliaro email of Dec 23)
const FLSPRING_U15_BOOKING = 'http://url5260.eventconnect.io/ls/click?upn=u001.cUCSVxMZY2gTfuHKt-2FJ5Q5bv00MV60A6WyEsD9ygjFaK7XSNsyXltxOMGNW299Fce8RfWkZ6ov9wh7DLbDCS3-2BBBcKt-2BVuUIXZMYVjDCiVojQCw7YdTyygeGPn7tc3lyjJ8qAJyWBLYQUChCVekXB7W90efFLh8hdFrVQESRtLwzel4Y2JnpbMqyOPCM4by-2Bw3kwq7IX4KQLPfgJpM3UsnWhKB1gpeu-2BW-2FmDjzyO8VGK3QuaSe71bSTa6FJKkKutiw24ErYJS1j5yteQbiq0d7hJvm4UYbvxFsMNqAIqgoI-3DVCPt_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8CmtOVHSTYjjQ9P5Y0sbNsEQcr3eCGFrUQz2cwXGQCurFLoZ6-2Fk3w-2Fmh9K8AoVa0qvd81Xcl2yQHD1YPgjSn7foNxyq2LIpXAvPu4665MsKb4a4Qcdg0xojOxY5tv0tcyeUPJANYwZvyxYNDC3lcvMDfTnGowqtB1kJYsOXes93VPWCDSuw97FnlkNgByeOzylrYfovSZA1aP3eMguaircUFdg37xqvGSsNH3Lu6vogIUJIIGOJ2zERav2ju6pksimZph3i16Zr0WKTosj1eB3kr6flKxK902zigj-2BwvjUwEw4rC3SDMpI40EIABaGMiJHDKwOolYWI3UjKhEyTQfcoHEISXyZUSaFO9Hqxjv-2BfhwurmRgQhEbu-2FKV0-2BTBkGeWvUeQGn0raC4gt5eX7OI-2FiMoU-2FZVRd-2BHqRIxJkhFSc8BmoOkuBrMy-2FxPWc7-2BWVh4-3D'


// NCFC Girls Junior Showcase (Raleigh, Nov 7–8) — Team Travel Source group-block links
// (blocks created by Jen, Sep 16; rooms release back to general inventory Wed, Sep 23).
const NCFC_U12_SOUTHCALVERT_BOOKING = 'https://u45467925.ct.sendgrid.net/ls/click?upn=u001.twiocRcK7Q2WvNS2eAoUiP7gSc3ysU7EqTeI696kqeVCCpGxqPFR8tToevsnQiFABhlis8rpEtfMAqfE8F4iBE5e6By954x5EO0ysFcHTooGaJLoj4mBHUwIFF7pd-2BEY7XP-_w31U-2F1YMhLU7dy-2BxDmaakwuTWn8o4WB6JO1lMeHYmr8zftzC71Vzsh4KzFg73Nb-2B2kiXwGFHqqtYnFt2sBqL75Wb5NuQ69AlbWr83iRwB9QhJAZJEqzl9N4YBWJ8RRcaGvR1kRHnnKFhKDcPGI5Mv76Qr2CMD8pNtLzxjMpkEVEWu9i4IQET3MjzlChDrLBcPYLE0eBCvvhXYN1XpYpl9Q-3D-3D'

const NCFC_U10WHITE_BOOKING = 'https://u45467925.ct.sendgrid.net/ls/click?upn=u001.twiocRcK7Q2WvNS2eAoUiP7gSc3ysU7EqTeI696kqeVCCpGxqPFR8tToevsnQiFABhlis8rpEtfMAqfE8F4iBE5e6By954x5EO0ysFcHTorMgkw1bPo4o50ndZaMF8lif-iA_VsVQwjg8Bs8wrF-2BBehcYDvxmWShX-2B9Ih5JEDiOhUEcTdRoylXQR7Eld3jb0yWvCUo3Rl-2B2T0cFfnEjMV-2B7e8FCIJJHSNYyOA8Px5iOQ5feHL224wepYK0iW3uTxHNpPgLmJzuQPVkciS4hW0ksl0xP2UiKslAsnh0tMNOk3rc7o04FaMcMt4SzFVQ7s4KYHpwrHEjtZYgCmYYQtQAuw5bsGlIqJ4lZbOcI0jfytOPtM-3D'

// NCFC Girls College Showcase (Raleigh, Nov 20–22) — Team Travel Source group blocks
// (created by Jen, Sep 16; rooms release Wed, Sep 23). Block window is Thu Nov 19 – Sun Nov 22.
const NCFC_U15PREM_BOOKING = 'https://u45467925.ct.sendgrid.net/ls/click?upn=u001.twiocRcK7Q2WvNS2eAoUiP7gSc3ysU7EqTeI696kqeU5HVbyHC6PwlPdrAeqwtrGEluRBWxD5HpPZMeTluW3cmkBtxyknHNqTxQXoyZWORbeddOkAuV-2FpC4w9Q5k1oNMnFgX_VsVQwjg8Bs8wrF-2BBehcYDvxmWShX-2B9Ih5JEDiOhUEcQ4JBiyh4KU3mORpjRUnBobbtJe-2BXxXsoUrcriWXqVTbXrSNrg6jBuUXwQViKtlGQq6gkEt3N5ffUPJvXRsd-2BrHm0qyAccRcCANh0COL49XOseo3E0Q-2Fz4S8-2B4sb4nVsXnOk2OZ2K2qkJXknGlyfPfI94KoGR4Vh3DXFIEBDrDr2w-3D-3D'
const NCFC_U16PREM_BOOKING = 'https://u45467925.ct.sendgrid.net/ls/click?upn=u001.twiocRcK7Q2WvNS2eAoUiP7gSc3ysU7EqTeI696kqeU5HVbyHC6PwlPdrAeqwtrGEluRBWxD5HpPZMeTluW3cmkBtxyknHNqTxQXoyZWORb-2BMMBTiTX0Mb2FraVa2958o-fy_VsVQwjg8Bs8wrF-2BBehcYDvxmWShX-2B9Ih5JEDiOhUEcT4OVwby2JrApQDi1ZuZ6fPtbE2w1IB4-2F8jd-2Bcv7WzHc7wc-2FT78MeWVy8kbDmptWeZ74yboZYm8kHiIp4JK-2BeXRtrup9zq48LrgPEPDKkSQH2O151u4InTpDIwiWr6wzh9ilN9k8euCkN6OGo0cDkZIXODkjGOX06lEujAh2IYJFQ-3D-3D'

// Booking instructions supplied by Jen Pagliaro for both NCFC weekends (Team Travel Source
// stay-to-play platform). Wording is hers; capitalisation normalised per house style.
const NCFC_BOOKING_STEPS = [
  'Hotel reservations for this stay-to-play event must be made through Team Travel Source (TTS).',
  'Click your team’s hotel reservation link below.',
  'Use your team code to access your team hotel reservation page.',
  'In the “Age Division” drop-down, select any field for your age group to reach your team hotel. Team divisions and field assignments are pending.',
  'Select your check-in and check-out dates.',
  'Select your room type and number of rooms.',
  'Complete your reservation with your personal information and credit card.',
  'You will receive an email confirmation once your reservation is complete.',
  'Booking help: Team Travel Source, (502) 354-9103.',
]

// Conference away-game rosters differ by season:
//   Fall  = U12 Pre-ECNL & Pre-ECNL RL, U13–U14 ECNL & ECNL RL
//   Spring = U11 Pre-ECNL, plus U12–U18/19 ECNL & ECNL RL (U11 is spring-only)
const FALL_LEAGUE_AGES = ['U12', 'U13', 'U14']
const FALL_LEAGUE_TEAMS = ['U12 Pre-ECNL', 'U12 Pre-ECNL RL', 'U13 ECNL', 'U13 ECNL RL', 'U14 ECNL', 'U14 ECNL RL']
const SPRING_LEAGUE_AGES = ['U11', 'U12', 'U13', 'U14', 'U15', 'U16', 'U17', 'U18/19']
const SPRING_LEAGUE_TEAMS = [
  'U11 Pre-ECNL',
  'U12 Pre-ECNL', 'U12 Pre-ECNL RL', 'U13 ECNL', 'U13 ECNL RL', 'U14 ECNL', 'U14 ECNL RL',
  'U15 ECNL', 'U15 ECNL RL', 'U16 ECNL', 'U16 ECNL RL', 'U17 ECNL', 'U17 ECNL RL',
  'U18/19 ECNL', 'U18/19 ECNL RL',
]


const PAC_U15PREM_BOOKING = 'https://app.eventpipe.com/event/62a0d5eb-bfac-4add-85b8-92895e81f832/search/G-00910602'
const PAC_U16PREM_BOOKING = 'https://app.eventpipe.com/event/62a0d5eb-bfac-4add-85b8-92895e81f832/search/G-00910609'
const PAC_U16PREM_SAT_BOOKING = 'https://app.eventpipe.com/event/62a0d5eb-bfac-4add-85b8-92895e81f832/search/G-00911039'

export const events = [
  // ================= CONFIRMED — ECNL New Jersey (COMPLETE — booking closed, event underway) =================
  {
    no: 1, sortDate: '2026-08-21', ages: ['U13', 'U14'], confirmed: true, action: false, closed: true, travel: 'drive',
    league: 'ECNL & ECNL RL', name: 'ECNL & ECNL RL Girls New Jersey 2026',
    dates: 'Aug 21–23, 2026 (Fri–Sun)', location: 'Somerset, NJ', venue: PDA_COMPLEX,
    note: 'Arrival is set by each team’s Friday kickoff: the two 11:40 AM teams (U13 ECNL, U13 ECNL RL) travel up Thursday, Aug 20 and need 3 nights (Thu–Sat). The two afternoon teams (U14 ECNL 1:30 PM, U14 ECNL RL 3:20 PM) drive up Friday morning and need only 2 nights (Fri–Sat). If your U14 team (ECNL or ECNL RL) was booked for 3 nights, you may cancel the first night (Thursday, Aug 20) if you’d like — only the late-kickoff teams have that option. The two U13 teams should keep all 3 nights.',
    teams: [
      {
        team: 'U13 ECNL', bookDeadline: 'Wed, Jul 29 @ 9:00 AM',
        kickoff: 'Fri, Aug 21 · 11:40 AM', arrivalDate: 'Thursday, Aug 20 (night before)', nights: '3 · Thu·Fri·Sat',
        players: 18, playerRooms: 18, coaches: 'Darrell Gonzalez', coachRooms: 1,
        teamCode: 'ECN--A8', hotelLink: NJ_BOOKING,
        hotels: [
          { name: 'Hampton Inn Princeton', address: '4385 US Highway 1, Princeton, NJ', rooms: '7 King Rooms w/ Sofa Bed' },
          { name: 'DoubleTree Princeton', address: '4355 US Highway 1, Princeton, NJ', rooms: '7 King Rooms w/ Sofa Bed' },
          { name: 'Sonesta ES Suites Princeton', address: '4375 US Route 1 South, Princeton, NJ', rooms: '5 King Suites w/ Sofa Bed' },
        ],
      },
      {
        team: 'U14 ECNL', bookDeadline: 'Wed, Jul 29 @ 9:00 AM',
        kickoff: 'Fri, Aug 21 · 1:30 PM', arrivalDate: 'Friday, Aug 21 morning (game day)', nights: '2 · Fri·Sat',
        players: 17, playerRooms: 17, coaches: 'Scott Villagran', coachRooms: 1,
        teamCode: 'ECN--M9', hotelLink: NJ_BOOKING,
        hotels: [
          { name: 'Delta Hotels Woodbridge', address: '515 US Hwy 1 South, Iselin, NJ', rooms: '2 Double Queen Rooms' },
          { name: 'Courtyard Edison Woodbridge', address: '3105 Woodbridge Ave, Edison, NJ', rooms: '6 Double Queen · 9 King w/ Sofa Bed' },
        ],
      },
      {
        team: 'U13 ECNL RL', bookDeadline: 'Fri, Jul 31 @ 10:30 AM',
        kickoff: 'Fri, Aug 21 · 11:40 AM', arrivalDate: 'Thursday, Aug 20 (night before)', nights: '3 · Thu·Fri·Sat',
        players: 18, playerRooms: 18, coaches: 'KJ Davis', coachRooms: 1,
        teamCode: 'ECN--F5', hotelLink: NJ_BOOKING,
        hotels: [
          { name: 'Crowne Plaza Edison', address: '2055 Lincoln Hwy, Edison, NJ', rooms: '3 Double Queen · 3 King w/ Sofa Bed' },
          { name: 'Comfort Inn Edison – New Brunswick', address: '831 Route 1 South, Edison, NJ', rooms: '11 Double Queen Rooms' },
        ],
      },
      {
        team: 'U14 ECNL RL', bookDeadline: 'Fri, Jul 31 @ 10:30 AM',
        kickoff: 'Fri, Aug 21 · 3:20 PM', arrivalDate: 'Friday, Aug 21 morning (game day)', nights: '2 · Fri·Sat',
        players: 17, playerRooms: 17, coaches: 'Darrell Gonzalez', coachRooms: 1,
        teamCode: 'ECN--E8', hotelLink: NJ_BOOKING,
        hotels: [
          { name: 'Hyatt Place Princeton', address: '3565 US Highway 1, Princeton, NJ', rooms: '11 Double/Double w/ Sofa Bed' },
          { name: 'Sonesta ES Suites Princeton', address: '4375 US Route 1 South, Princeton, NJ', rooms: '8 King Suites w/ Sofa Bed' },
        ],
      },
    ],
  },

  // ================= CONFIRMED — Pre-ECNL (booking CLOSED — deadlines passed) =================
  {
    no: 3, sortDate: '2026-10-03', ages: ['U11', 'U12'], confirmed: true, action: false, closed: true, travel: 'either',
    league: 'Pre-ECNL', name: 'Pre-ECNL Carolina Cup',
    dates: 'Oct 3–4, 2026 (Sat–Sun)', location: 'Wilmington, NC',
    note: 'Hotel booking closed Sun, Aug 16. Both teams are at the Hampton Inn Wilmington — 2 Queen Beds w/ breakfast, $140/night, 2 nights (Fri 10/2 & Sat 10/3). Coach Steve Campbell’s room is in the U12 block. Rooms still needed: contact your team manager.',
    teams: [
      {
        team: 'U11 Pre-ECNL', bookDeadline: 'Sun, Aug 16 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 2 (night before)', nights: '2 · Fri·Sat',
        players: 13, playerRooms: 13, coaches: 'Steve Campbell', coachRooms: 0,
        teamCode: '', hotelLink: WILMINGTON_U11_BOOKING,
        hotels: [
          { name: 'Hampton Inn Wilmington – University Area/Smith Creek Station', address: '124 Old Eastwood Rd, Wilmington, NC 28403', rooms: '13-room block · 2 Queen Beds w/ breakfast · $140/night' },
        ],
      },
      {
        team: 'U12 Pre-ECNL', bookDeadline: 'Sun, Aug 16 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 2 (night before)', nights: '2 · Fri·Sat',
        players: 12, playerRooms: 12, coaches: 'Steve Campbell', coachRooms: 1,
        teamCode: '', hotelLink: WILMINGTON_U12_BOOKING,
        hotels: [
          { name: 'Hampton Inn Wilmington – University Area/Smith Creek Station', address: '124 Old Eastwood Rd, Wilmington, NC 28403', rooms: '13-room block (12 players + coach) · 2 Queen Beds w/ breakfast · $140/night' },
        ],
      },
    ],
  },
  {
    no: 4, sortDate: '2026-10-31', ages: ['U10', 'U11', 'U12'], confirmed: true, action: false, closed: true, travel: 'drive',
    league: 'Pre-ECNL', name: 'Pre-ECNL East Coast Cup',
    dates: 'Oct 31 – Nov 1, 2026 (Sat–Sun)', location: 'Richmond, VA',
    note: 'Hotel booking closed Sun, Sep 6 @ 7:00 PM. All five teams check in Friday, Oct 30 (2 nights, Fri & Sat). Rooms still needed: contact your team manager or EventConnect, (888) 723-2064.',
    teams: [
      { team: 'U10 Red', bookDeadline: 'Sun, Sep 6 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 30 (night before)', nights: '2 · Fri·Sat',
        teamCode: '', hotelLink: ECC_U10_BOOKING,
        hotels: [
          { name: 'Hampton Inn Richmond West Innsbrook', address: '10800 W Broad St, Glen Allen, VA', rooms: '13-room block · 2 Queen Beds · $179/night avg (shares hotel with U11 Pre-ECNL RL)' },
        ] },
      { team: 'U11 Pre-ECNL', bookDeadline: 'Sun, Sep 6 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 30 (night before)', nights: '2 · Fri·Sat',
        teamCode: '', hotelLink: ECC_U11_BOOKING,
        hotels: [
          { name: 'Richmond Marriott Short Pump', address: '4240 Dominion Boulevard, Glen Allen, VA', rooms: '13-room block · 2 Queen Beds · $169/night avg (shares hotel with U12 Pre-ECNL)' },
        ] },
      { team: 'U11 Pre-ECNL RL', bookDeadline: 'Sun, Sep 6 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 30 (night before)', nights: '2 · Fri·Sat',
        teamCode: '', hotelLink: ECC_U11RL_BOOKING,
        hotels: [
          { name: 'Hampton Inn Richmond West Innsbrook', address: '10800 W Broad St, Glen Allen, VA', rooms: '14-room block · 2 Queen Beds · $179/night avg (shares hotel with U10 Red)' },
        ] },
      { team: 'U12 Pre-ECNL', bookDeadline: 'Sun, Sep 6 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 30 (night before)', nights: '2 · Fri·Sat',
        teamCode: '', hotelLink: ECC_U12_BOOKING,
        hotels: [
          { name: 'Richmond Marriott Short Pump', address: '4240 Dominion Boulevard, Glen Allen, VA', rooms: '13-room block · 2 Queen Beds · $169/night avg (shares hotel with U11 Pre-ECNL)' },
        ] },
      { team: 'U12 Pre-ECNL RL', bookDeadline: 'Sun, Sep 6 @ 7:00 PM',
        arrivalDate: 'Fri, Oct 30 (night before)', nights: '2 · Fri·Sat',
        teamCode: '', hotelLink: ECC_U12RL_BOOKING,
        hotels: [
          { name: 'Hyatt House Richmond / Short Pump', address: '11800 W Broad Street, Richmond, VA', rooms: '14-room block · 2 Queen Beds · $179/night avg' },
        ] },
    ],
  },

  // ================= CONFIRMED — ECNL Florida (FLY — book flights now) =================
  {
    no: 5, sortDate: '2026-12-05', ages: ['U16', 'U17'], confirmed: true, action: false, closed: true, travel: 'fly',
    league: 'ECNL', name: 'ECNL Girls Florida — Fall',
    dates: 'Dec 5–7, 2026 (Sat–Mon)', location: 'Sanford (Orlando area), FL',
    note: 'Both teams are in the same hotel. Hotel booking closed Wed, Sep 30 at 7:00 PM. Flights are open to book. U18/19 ECNL is not attending (withdrawn Nov 11).',
    teams: [
      { team: 'U16 ECNL', players: 19, playerRooms: 19, coaches: 'Harry Canellakis', coachRooms: 1,
        bookDeadline: 'Closed — booked Wed, Sep 30', arrivalDate: 'Fri, Dec 4 (night before)', nights: '3 · Fri·Sat·Sun',
        teamCode: '#2341598', hotelLink: ORLANDO_U16_BOOKING,
        hotels: [
          { name: 'Courtyard Orlando Lake Buena Vista in the Marriott Village', address: '8623 Vineland Avenue, Orlando, FL', rooms: '18-room block · 2 Queen Beds, non-smoking · $152/night avg · 407-938-9001' },
        ] },
      { team: 'U17 ECNL', players: 17, playerRooms: 17, coaches: 'Matt Dwyer', coachRooms: 1,
        bookDeadline: 'Closed — booked Wed, Sep 30', arrivalDate: 'Fri, Dec 4 (night before)', nights: '3 · Fri·Sat·Sun',
        teamCode: '#2341600', hotelLink: ORLANDO_U17_BOOKING,
        hotels: [
          { name: 'Courtyard Orlando Lake Buena Vista in the Marriott Village', address: '8623 Vineland Avenue, Orlando, FL', rooms: '18-room block · 2 Queen Beds, non-smoking · $152/night avg · 407-938-9001' },
        ] },
    ],
  },
  {
    no: 6, sortDate: '2027-01-09', ages: ['U16', 'U17', 'U18/19'], confirmed: true, action: false, travel: 'fly',
    league: 'ECNL', name: 'ECNL Girls Florida — Winter',
    dates: 'Jan 9–11, 2027 (Sat–Mon)', location: 'Lakewood Ranch, FL',
    note: 'Placement confirmed by the ECNL on Oct 19; the team list is final. Team hotels changed Nov 20–22 (Jen Pagliaro). Reservations at the previous hotels transfer through the EventConnect confirmation email or EventConnect, (888) 723-2064; no new deposit. Team hotel blocks closed Sun, Nov 29 (U17) and Thu, Dec 3 (U16, U18/19).',
    teams: [
      { team: 'U16 ECNL', players: 19, playerRooms: 19, coaches: 'Harry Canellakis', coachRooms: 1,
        bookDeadline: 'Closed — Thu, Dec 3 @ 7:00 PM', arrivalDate: 'Fri, Jan 8 (night before)', nights: '3 · Fri·Sat·Sun',
        teamCode: '#2388674', hotelLink: LWR_U16_CARETTA_BOOKING,
        hotels: [
          { name: 'Caretta Landing Sarasota', address: '5965 Brookhill Boulevard, Sarasota, FL', rooms: 'Standard Room, 2 Queen Beds · replaces Hilton St. Petersburg Carillon Park', bookLink: LWR_U16_CARETTA_BOOKING },
          { name: 'Coral Pointe Sarasota', address: 'Sarasota, FL', rooms: 'Same property as Caretta Landing', bookLink: LWR_U16_CORAL_BOOKING },
        ] },
      { team: 'U17 ECNL', players: 17, playerRooms: 17, coaches: 'Matt Dwyer', coachRooms: 1,
        bookDeadline: 'Closed — Sun, Nov 29 @ 7:00 PM', arrivalDate: 'Fri, Jan 8 (night before)', nights: '3 · Fri·Sat·Sun',
        teamCode: '#2388676', hotelLink: LWR_U17_FAIRFIELD_BOOKING,
        hotels: [
          { name: 'Fairfield Inn & Suites by Marriott Venice', address: '2935 Executive Drive, Venice, FL', rooms: '7-room block · Studio, 1 King Bed with Sofa Bed · 941-488-4343 · replaces Holiday Inn Express Tampa-Brandon', bookLink: LWR_U17_FAIRFIELD_BOOKING },
          { name: 'TownePlace Suites Venice', address: 'Venice, FL', rooms: 'Transferred reservations only' },
        ] },
      { team: 'U18/19 ECNL', players: 17, playerRooms: 17, coaches: 'Matt Dwyer', coachRooms: 1,
        bookDeadline: 'Closed — Thu, Dec 3 @ 7:00 PM', arrivalDate: 'Fri, Jan 8 (night before)', nights: '3 · Fri·Sat·Sun',
        teamCode: '#2388677', hotelLink: LWR_U18_STAYBRIDGE_BOOKING,
        hotels: [
          { name: 'Staybridge Suites Sarasota - Bradenton Airport', address: '2645 University Parkway, Sarasota, FL', rooms: 'Suites, 2 Queen Beds + Sofa Bed, Full Kitchen · replaces Holiday Inn Express Tampa-Brandon', bookLink: LWR_U18_STAYBRIDGE_BOOKING },
          { name: 'Hampton Inn & Suites Sarasota/Bradenton Airport', address: 'Sarasota, FL', rooms: 'Transferred reservations only' },
          { name: 'Hilton Garden Inn Sarasota Bradenton Airport', address: 'Sarasota, FL', rooms: 'Transferred reservations only' },
        ] },
    ],
  },
  {
    no: 7, sortDate: '2027-02-26', ages: ['U15'], confirmed: true, action: true, travel: 'fly',
    league: 'ECNL', name: 'ECNL Girls Florida — Spring',
    dates: 'Feb 26–28, 2027 (Fri–Sun)', location: 'Lakewood Ranch, FL',
    note: 'U15 ECNL only. U18/19 ECNL plays ECNL Girls Florida Winter, Jan 9–11.',
    teams: [
      { team: 'U15 ECNL', players: 16, playerRooms: 16, coaches: 'Scott Villagran', coachRooms: 1,
        bookDeadline: 'Tue, Dec 29 @ 7:00 PM EST', arrivalDate: 'Thu, Feb 25 (night before)', nights: '3 · Thu·Fri·Sat',
        teamCode: '#2449198', hotelLink: FLSPRING_U15_BOOKING,
        hotels: [
          { name: 'Comfort Inn & Suites Sarasota I75', address: '5931 Commercial Way, Sarasota, FL', rooms: '18 rooms · Standard Room, 2 Queen Beds · $259 per night plus tax · 941-342-8778', bookLink: FLSPRING_U15_BOOKING },
        ] },
    ],
  },

  // ================= CONFIRMED — ECNL NC Spring (drive; hotels to follow) =================
  {
    no: 8, sortDate: '2027-05-29', ages: ['U15', 'U16', 'U17'], confirmed: true, action: false, travel: 'drive',
    league: 'ECNL', name: 'ECNL Girls North Carolina — Spring',
    dates: 'May 29–31, 2027 (Sat–Mon)', location: 'Greensboro, NC', note: '',
    teams: [
      { team: 'U15 ECNL', players: 16, playerRooms: 16, coaches: 'Scott Villagran', coachRooms: 1, bookDeadline: '', teamCode: '', hotelLink: '', hotels: [] },
      { team: 'U16 ECNL', players: 19, playerRooms: 19, coaches: 'Harry Canellakis', coachRooms: 1, bookDeadline: '', teamCode: '', hotelLink: '', hotels: [] },
      { team: 'U17 ECNL', players: 17, playerRooms: 17, coaches: 'Matt Dwyer', coachRooms: 1, bookDeadline: '', teamCode: '', hotelLink: '', hotels: [] },
    ],
  },

  // ================= ECNL RL showcases =================
  {
    no: 10, sortDate: '2027-01-08', ages: ['U17', 'U18/19'], teamsList: ['U17 ECNL RL', 'U18/19 ECNL RL'], confirmed: true, action: false, travel: 'fly',
    league: 'ECNL RL', name: 'ECNL RL Girls Florida — Winter',
    dates: 'Jan 8–10, 2027 (Fri–Sun)', location: 'Sanford, FL',
    note: 'Placement confirmed by the ECNL on Oct 20; the team list is final. Both teams are in the same hotel. Hotel blocks closed Wed, Nov 11 at 7:00 PM.',
    teams: [
      { team: 'U17 ECNL RL', bookDeadline: 'Closed — Wed, Nov 11 @ 7:00 PM',
        arrivalDate: 'Thu, Jan 7 (night before)', nights: '3 · Thu·Fri·Sat',
        teamCode: '#2387759', hotelLink: RLFL_U17_BOOKING,
        hotels: [
          { name: 'Hilton Orlando/Altamonte Springs', address: '350 S Northlake Blvd, Altamonte Springs, FL', rooms: '18-room block · 2 Queen Beds · 407-830-1985', bookLink: RLFL_U17_BOOKING },
        ] },
      { team: 'U18/19 ECNL RL', bookDeadline: 'Closed — Wed, Nov 11 @ 7:00 PM',
        arrivalDate: 'Thu, Jan 7 (night before)', nights: '3 · Thu·Fri·Sat',
        teamCode: '#2387760', hotelLink: RLFL_U18_BOOKING,
        hotels: [
          { name: 'Hilton Orlando/Altamonte Springs', address: '350 S Northlake Blvd, Altamonte Springs, FL', rooms: '18-room block · 2 Queen Beds · 407-830-1985', bookLink: RLFL_U18_BOOKING },
        ] },
    ],
  },
  // ── OFF the guide (per Win, Sep 12): ECNL RL Florida — Spring (Feb 26–28) is Leaders Cup
  //    qualifiers only at U15–U17; we are NOT attending. Restore if that changes. ──
  // {
  //   no: 11, sortDate: '2027-02-26', ages: ['U15', 'U16'], teamsList: ['U15 ECNL RL', 'U16 ECNL RL'], confirmed: false, action: false, travel: 'fly',
  //   league: 'ECNL RL', name: 'ECNL RL Girls Florida — Spring',
  //   dates: 'Feb 26–28, 2027 (Fri–Sun)', location: 'Lakewood Ranch, FL',
  //   note: 'Requested for U15–U18/19.', teams: [],
  // },
  {
    no: 12, sortDate: '2027-05-28', ages: ['U15', 'U16'], teamsList: ['U15 ECNL RL', 'U16 ECNL RL'], confirmed: true, action: false, travel: 'drive',
    league: 'ECNL RL', name: 'ECNL RL Girls North Carolina',
    dates: 'May 28–30, 2027 (Fri–Sun)', location: 'Winston-Salem, NC',
    note: 'U15 and U16 ECNL RL placed. U17 ECNL RL not placed in this event.', teams: [],
  },

  // NOTE: WAGS Tournament (Oct 10–12, Northern VA — U12 RL + 13/14 ECNL & RL) is deliberately
  // NOT on the guide: day-trip event, no team hotels (Loudoun / N. Fairfax fields; Fredericksburg is U16–19 only).

  // ================= PENDING — Non-ECNL travel events (applied; NOT yet confirmed) =================
  {
    no: 13, sortDate: '2026-11-07', ages: ['U10', 'U12'],
    confirmed: true, action: false, closed: true, travel: 'drive',
    league: 'Showcase', name: 'NCFC Girls Junior Showcase',
    dates: 'Nov 7–8, 2026 (Sat–Sun)', location: 'Raleigh, NC', venue: 'WRAL Soccer Park, Raleigh, NC',
    note: 'Two teams attend, per the club tournament plan: U10 White and U12 South Calvert. U13 ECNL RL and U14 ECNL RL withdrew on Oct 2, 2026. Hotel blocks were held through Team Travel Source; unclaimed rooms returned to general inventory on Wednesday, Sept 23. Booking help: Team Travel Source, (502) 354-9103.',
    bookingSteps: NCFC_BOOKING_STEPS,
    teams: [
      { team: 'U10 White', bookDeadline: 'Closed — rooms released Wed, Sep 23',
        arrivalDate: 'Fri, Nov 6 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00773636', hotelLink: NCFC_U10WHITE_BOOKING,
        hotels: [
          { name: 'La Quinta Inn by Wyndham Raleigh Durham Airport', address: 'Raleigh Durham Airport, Morrisville, NC', rooms: '24 room nights held · Group G-00773636', bookLink: NCFC_U10WHITE_BOOKING },
        ] },
      { team: 'U12 South Calvert', bookDeadline: 'Closed — rooms released Wed, Sep 23',
        arrivalDate: 'Fri, Nov 6 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00777448', hotelLink: NCFC_U12_SOUTHCALVERT_BOOKING,
        hotels: [
          { name: 'La Quinta Inn by Wyndham Raleigh Durham Airport', address: 'Raleigh Durham Airport, Morrisville, NC', rooms: '32 room nights held · Group G-00777448', bookLink: NCFC_U12_SOUTHCALVERT_BOOKING },
        ] },
    ],
  },
  {
    no: 14, sortDate: '2026-11-20', ages: ['U15', 'U16'],
    confirmed: true, action: false, closed: true, travel: 'drive',
    league: 'Showcase', name: 'NCFC Girls College Showcase',
    dates: 'Nov 20–22, 2026', location: 'Raleigh, NC', venue: 'WRAL Soccer Park, Raleigh, NC',
    note: 'Premier teams only. The ECNL RL teams play the PDA Girls Invitational (Nov 21–22) that weekend. Hotel blocks were held through Team Travel Source; unclaimed rooms returned to general inventory on Wednesday, Sept 23. Booking help: Team Travel Source, (502) 354-9103.',
    bookingSteps: NCFC_BOOKING_STEPS,
    teams: [
      { team: 'U15 Premier', bookDeadline: 'Closed — rooms released Wed, Sep 23',
        arrivalDate: 'Thu, Nov 19 (night before)', nights: '3 · Thu·Fri·Sat',
        teamCode: 'Group G-00773786', hotelLink: NCFC_U15PREM_BOOKING,
        hotels: [
          { name: 'Candlewood Suites Rocky Mount', address: 'Rocky Mount, NC', rooms: '51 room nights held · Group G-00773786', bookLink: NCFC_U15PREM_BOOKING },
        ] },
      { team: 'U16 Premier', bookDeadline: 'Closed — rooms released Wed, Sep 23',
        arrivalDate: 'Thu, Nov 19 (night before)', nights: '3 · Thu·Fri·Sat',
        teamCode: 'Group G-00773815', hotelLink: NCFC_U16PREM_BOOKING,
        hotels: [
          { name: 'Home2 Suites by Hilton Durham Chapel Hill', address: 'Durham, NC', rooms: '54 room nights held · Group G-00773815', bookLink: NCFC_U16PREM_BOOKING },
        ] },
    ],
  },
  {
    no: 15, sortDate: '2026-11-21', ages: ['U15', 'U16', 'U17', 'U18/19'],
    teamsList: ['U15 ECNL', 'U15 ECNL RL', 'U16 ECNL', 'U16 ECNL RL', 'U17 ECNL', 'U17 ECNL RL', 'U18/19 ECNL', 'U18/19 ECNL RL'],
    confirmed: true, action: false, closed: true, travel: 'drive',
    league: 'Showcase', name: 'PDA Girls Invitational (Thanksgiving Showcase)',
    dates: 'Nov 21–22, 2026 (Sat–Sun)', location: 'New Jersey', venue: PDA_COMPLEX,
    note: 'Kickoffs are out: two games per team, Saturday and Sunday, across seven sites in central New Jersey. Only four of the eight teams play at the PDA complex; each team’s times and fields are in its block below. Booking closed Friday, Sept 25 @ 8:00 AM. Blocks were held through On Location / Anthony Travel and are Friday & Saturday nights (check in Fri, Nov 20 · check out Sun, Nov 22). U15 ECNL, U16 ECNL and U16 ECNL RL kick off Saturday afternoon and stay Saturday night only; a booking that includes Friday night is changed through On Location / Anthony Travel (the confirmation email or the number below), not with the hotel. Hotels and team codes below are the blocks as booked. Team codes use a double dash; PDA--O9 and PDA--O4 use the letter O, not zero. On Location Anthony Travel: (866) 386-0059.',
    teams: [
      { team: 'U15 ECNL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 1:00 PM · Mountain Park, Field 2 · Sun 8:00 AM · Somerville HS, Field 2',
        arrivalDate: 'Sat, Nov 21 (day of first game)', nights: '1 · Sat', teamCode: 'PDA--T7', hotelLink: PDA_BK_T7,
        hotels: [
          { name: 'Hyatt House Branchburg/Bridgewater', address: '3141 U.S. 22, Branchburg, NJ', rooms: '15 rooms · 1-BR Suite, King + sofa bed · $144/night · Code PDA--T7', bookLink: PDA_BK_T7 },
          { name: 'Residence Inn Bridgewater Branchburg', address: '3241 Route 22, Branchburg, NJ', rooms: '3 overflow rooms · King + sofa bed · $150/night · Code PDA--U8', bookLink: PDA_BK_U8 },
        ] },
      { team: 'U15 ECNL RL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 9:40 AM · Princeton Day School, Field 1 · Sun 1:00 PM · Princeton Day School, Field 1', coaches: 'Sara Butler',
        arrivalDate: 'Fri, Nov 20 (night before)', nights: '2 · Fri·Sat', teamCode: 'PDA--N9', hotelLink: PDA_BK_N9,
        hotels: [
          { name: 'Sonesta Select Whippany Hanover', address: '157 New Jersey 10, Whippany, NJ', rooms: '17 rooms · 2 Queen Beds · $169/night · Code PDA--N9', bookLink: PDA_BK_N9 },
        ] },
      { team: 'U16 ECNL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 2:40 PM · PDA Main Complex, Field 5 · Sun 9:40 AM · PDA Main Complex, Field 7',
        arrivalDate: 'Sat, Nov 21 (day of first game)', nights: '1 · Sat', teamCode: 'PDA--O9 (letter O)', hotelLink: PDA_BK_O9,
        hotels: [
          { name: 'Delta Hotels by Marriott Basking Ridge', address: '80 Allen Rd, Basking Ridge, NJ', rooms: '14 rooms · 2 Queen Beds · $169/night · Code PDA--O9 (letter O, not zero) · pet-free hotel', bookLink: PDA_BK_O9 },
          { name: 'Residence Inn Bridgewater Branchburg', address: '3241 Route 22, Branchburg, NJ', rooms: '6 overflow rooms · King + sofa bed · $150/night · Code PDA--D9', bookLink: PDA_BK_D9 },
        ] },
      { team: 'U16 ECNL RL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 2:40 PM · Somerville HS, Field 1 · Sun 2:40 PM · PDA Morningside, Field 13',
        arrivalDate: 'Sat, Nov 21 (day of first game)', nights: '1 · Sat', teamCode: 'PDA--N6', hotelLink: PDA_BK_N6,
        hotels: [
          { name: 'DoubleTree by Hilton Princeton', address: '4355 U.S. 1, Princeton, NJ', rooms: '20 rooms · 7 King + sofa bed ($179/night) & 13 × 2 Queen ($199/night) · Code PDA--N6', bookLink: PDA_BK_N6 },
        ] },
      { team: 'U17 ECNL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 9:40 AM · PDA Main Complex, Field 8 · Sun 11:20 AM · PDA Main Complex, Field 8',
        arrivalDate: 'Fri, Nov 20 (night before)', nights: '2 · Fri·Sat', teamCode: 'PDA--J5', hotelLink: PDA_BK_J5,
        hotels: [
          { name: 'Courtyard by Marriott Ewing Princeton', address: '360 Scotch Road, Ewing Township, NJ', rooms: '15 rooms · 2 Queen Beds · $144/night · Code PDA--J5', bookLink: PDA_BK_J5 },
        ] },
      { team: 'U17 ECNL RL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 9:40 AM · The Pingry School, Field 2 · Sun 11:20 AM · The Pingry School, Field 3',
        arrivalDate: 'Fri, Nov 20 (night before)', nights: '2 · Fri·Sat', teamCode: 'PDA--Z2', hotelLink: PDA_BK_Z2,
        hotels: [
          { name: 'Holiday Inn Express and Suites North Brunswick', address: '2095 US Hwy 1, North Brunswick, NJ', rooms: '14 rooms · 2 Queen Beds · $139/night · Code PDA--Z2', bookLink: PDA_BK_Z2 },
          { name: 'The Heldrich Hotel', address: '10 Livingston Avenue, New Brunswick, NJ', rooms: '3 overflow rooms · 2 Double Beds · $135/night · Code PDA--K8', bookLink: PDA_BK_K8 },
        ] },
      { team: 'U18/19 ECNL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 9:40 AM · PDA Morningside, Field 15 · Sun 2:40 PM · PDA Main Complex, Field 2',
        arrivalDate: 'Fri, Nov 20 (night before)', nights: '2 · Fri·Sat', teamCode: 'PDA--Q7', hotelLink: PDA_BK_Q7,
        hotels: [
          { name: 'Crowne Plaza Edison', address: '2055 Lincoln Hwy, Edison, NJ', rooms: '11 rooms · 2 Queen Beds · $149/night · Code PDA--Q7', bookLink: PDA_BK_Q7 },
          { name: 'Home2 Suites by Hilton Edison', address: '858 New Durham Road, Edison, NJ', rooms: '8 overflow rooms · King + sofa bed · $159/night · Code PDA--D2', bookLink: PDA_BK_D2 },
        ] },
      { team: 'U18/19 ECNL RL', bookDeadline: 'Closed — booked Fri, Sep 25', kickoff: 'Sat 9:40 AM · PDA Morningside, Field 18 · Sun 11:20 AM · Rutgers University Park, Field 2',
        arrivalDate: 'Fri, Nov 20 (night before)', nights: '2 · Fri·Sat', teamCode: 'PDA--O4 (letter O)', hotelLink: PDA_BK_O4,
        hotels: [
          { name: 'Sonesta Select Whippany Hanover', address: '157 New Jersey 10, Whippany, NJ', rooms: '18 rooms · 2 Queen Beds · $169/night · Code PDA--O4 (letter O, not zero)', bookLink: PDA_BK_O4 },
        ] },
    ],
  },
  {
    no: 16, sortDate: '2027-03-12', ages: ['U15', 'U16', 'U17', 'U18/19'],
    teamsList: ['U15 ECNL', 'U15 ECNL RL', 'U16 ECNL', 'U16 ECNL RL', 'U17 ECNL', 'U17 ECNL RL', 'U18/19 ECNL', 'U18/19 ECNL RL'],
    confirmed: false, action: false, travel: 'drive',
    league: 'Tournament', name: 'Jefferson Cup (Olders)',
    dates: 'Mar 12–14, 2027 (Fri–Sun)', location: 'Richmond, VA',
    note: 'Non-ECNL travel tournament.', teams: [],
  },
  {
    no: 17, sortDate: '2027-05-28', ages: ['U17'], teamsList: ['U17 ECNL RL'], confirmed: false, action: false, travel: 'drive',
    league: 'Showcase', name: 'PDA Memorial Day',
    dates: 'Memorial Day weekend, May 2027 — dates being finalized', location: 'New Jersey',
    note: 'U17 ECNL RL only. Dates being finalized — Memorial Day falls late in 2027 and this currently overlaps ECNL RL North Carolina (May 28–30). U13 and U14 attendance TBD.', teams: [],
  },

  // ================= CONFIRMED — ECNL Wilmington (U13/U14) =================
  // ── Temporarily off the guide (per Harry, Aug 2026): ECNL Wilmington U13/U14. Uncomment to restore. ──
  // {
  //   no: 25, sortDate: '2026-10-10', ages: ['U13', 'U14'], confirmed: true, action: true, travel: 'either',
  //   league: 'ECNL', name: 'ECNL Wilmington (U13/U14)',
  //   dates: 'Oct 10–12, 2026 (Sat–Mon)', location: 'Wilmington, NC', note: '',
  //   teams: [
  //     { team: 'U13 ECNL', players: 18, playerRooms: 18, coaches: 'Darrell Gonzalez', coachRooms: 1, bookDeadline: '', teamCode: '', hotelLink: '', hotels: [] },
  //     { team: 'U14 ECNL', players: 17, playerRooms: 17, coaches: 'Scott Villagran', coachRooms: 1, bookDeadline: '', teamCode: '', hotelLink: '', hotels: [] },
  //   ],
  // },

  // ================= LEAGUE — Conference AWAY games in PA/NJ (locals excluded) =================
  // Families book their OWN hotel near the facility IF their team's kickoff meets the
  // overnight rule (NJ before 1 PM · elsewhere before 11 AM). No action until game times
  // are released; then flip action:true and list only the teams that qualify.
  { no: 18, sortDate: '2026-11-14', league: 'League', type: 'league', confirmed: true, action: false, closed: true, travel: 'drive',
    ages: FALL_LEAGUE_AGES, teamsList: FALL_LEAGUE_TEAMS,
    name: 'League @ PDA Blue', dates: 'Sat, Nov 14, 2026', location: 'PDA Blue Main Complex, Somerset, NJ', venue: PDA_COMPLEX,
    note: 'Played Sat, Nov 14, 2026. Rescheduled from Sat, Sep 26, which was rained out. Times and fields from PlayMetrics, checked Nov 4, and approved in Athlete One. All six teams also play PDA White in Toms River on Sunday, Nov 15. U13 ECNL, U14 ECNL and U14 ECNL RL are flagged for Friday and Saturday night — a two-night stay.',
    // NJ venue: overnight if kickoff before 1:00 PM. Times/fields per PlayMetrics, Nov 4,
    // matching Athlete One (ECNL Girls North Atlantic 2026-27, ECNL RL and Pre-ECNL North Atlantic).
    games: [
      { team: 'U13 ECNL', time: '8:00 AM · Field 5', overnight: true },
      { team: 'U13 ECNL RL', time: '8:00 AM · Field 3', overnight: true },
      { team: 'U14 ECNL', time: '10:00 AM · Field 5', overnight: true },
      { team: 'U14 ECNL RL', time: '10:00 AM · Field 3', overnight: true },
      { team: 'U12 Pre-ECNL', time: '12:30 PM · Field 7', overnight: true },
      { team: 'U12 Pre-ECNL RL', time: '2:00 PM · Field 7', overnight: false },
    ],
    teams: [] },
  { no: 19, sortDate: '2026-11-15', league: 'League', type: 'league', confirmed: true, action: false, closed: true, travel: 'drive',
    ages: FALL_LEAGUE_AGES, teamsList: FALL_LEAGUE_TEAMS,
    name: 'League @ PDA White', dates: 'Sun, Nov 15, 2026', location: 'Toms River, NJ',
    venue: 'Toms River High School North, 1245 Old Freehold Rd, Toms River, NJ 08753 — Field 1',
    note: 'Played Sun, Nov 15, 2026. Rescheduled from Sun, Sep 27, which was rained out. Times and fields from PlayMetrics, checked Nov 4, and approved in Athlete One. Two venues, both in Toms River — not the PDA complex. The U13 and U14 teams play at Toms River HS North, Field 1; the U12s play at Walnut Street Elementary, Field 1. All six teams play PDA Blue in Somerset on Saturday, Nov 14 and stay Saturday night. Somerset to Toms River is about an hour, so book near Toms River, not Somerset.',
    // PlayMetrics, Nov 4. This supersedes Josh Osit's Nov 2 email, which had U13 RL and U14 RL
    // the other way round (U13 RL 12:30, U14 RL 2:15).
    // Walnut Street Elementary appears in PlayMetrics under two names; it is one venue.
    // PDA flight labels: Pre-ECNL 1 = our U12 Pre-ECNL, Pre-ECNL 2 = our U12 Pre-ECNL RL.
    // Every team played in NJ on Saturday, so all six stay Saturday night whatever Sunday's
    // kickoff — the kickoff-time rule does not apply to the second day of an away weekend.
    games: [
      { team: 'U14 ECNL', time: '9:00 AM · Toms River HS North, Field 1', overnight: true },
      { team: 'U13 ECNL', time: '10:45 AM · Toms River HS North, Field 1', overnight: true },
      { team: 'U12 Pre-ECNL RL', time: '12:00 PM · Walnut St Elementary, Field 1', overnight: true },
      { team: 'U14 ECNL RL', time: '12:30 PM · Toms River HS North, Field 1', overnight: true },
      { team: 'U12 Pre-ECNL', time: '1:30 PM · Walnut St Elementary, Field 1', overnight: true },
      { team: 'U13 ECNL RL', time: '2:15 PM · Toms River HS North, Field 1', overnight: true },
    ],
    teams: [] },
  { no: 20, sortDate: '2026-10-24', league: 'League', type: 'league', confirmed: true, action: false, closed: true, travel: 'drive',
    ages: FALL_LEAGUE_AGES, teamsList: FALL_LEAGUE_TEAMS,
    name: 'League @ Penn Fusion', dates: 'Sat, Oct 24, 2026', location: 'Downingtown, PA',
    note: 'Played Sat, Oct 24, 2026.',
    // PA venue: overnight if kickoff before 11:00 AM
    games: [
      { team: 'U12 Pre-ECNL', time: '10:30 AM', overnight: true },
      { team: 'U12 Pre-ECNL RL', time: '9:00 AM', overnight: true },
      { team: 'U13 ECNL', time: '9:00 AM', overnight: true },
      { team: 'U13 ECNL RL', time: '12:30 PM', overnight: false },
      { team: 'U14 ECNL', time: '10:45 AM', overnight: true },
      { team: 'U14 ECNL RL', time: '12:00 PM', overnight: false },
    ],
    teams: [] },
  { no: 21, sortDate: '2027-03-21', league: 'League', type: 'league', confirmed: true, action: false, travel: 'drive',
    ages: SPRING_LEAGUE_AGES, teamsList: SPRING_LEAGUE_TEAMS,
    name: 'League @ Hex FC', dates: 'Sun, Mar 21, 2027', location: 'Pennsylvania', note: '', teams: [] },
  { no: 22, sortDate: '2027-04-11', league: 'League', type: 'league', confirmed: true, action: false, travel: 'drive',
    ages: SPRING_LEAGUE_AGES, teamsList: SPRING_LEAGUE_TEAMS,
    name: 'League @ Philadelphia Ukrainians', dates: 'Sun, Apr 11, 2027', location: 'Pennsylvania', note: '', teams: [] },
  { no: 23, sortDate: '2027-04-25', league: 'League', type: 'league', confirmed: true, action: false, travel: 'drive',
    ages: SPRING_LEAGUE_AGES, teamsList: SPRING_LEAGUE_TEAMS,
    name: 'League @ Match Fit', dates: 'Sat, Apr 25, 2027', location: 'New Jersey', note: '', teams: [] },
  { no: 24, sortDate: '2027-05-08', league: 'League', type: 'league', confirmed: true, action: false, travel: 'drive',
    ages: SPRING_LEAGUE_AGES, teamsList: SPRING_LEAGUE_TEAMS,
    name: 'League @ FC Delco', dates: 'Sat, May 8, 2027', location: 'Pennsylvania', note: '', teams: [] },

  // ================= LEAGUE CUP — away match needing a hotel (U15–U18/19) =================
  { no: 28, sortDate: '2026-12-13', league: 'League', type: 'league', confirmed: true, action: false, closed: true, travel: 'drive',
    ages: ['U15', 'U16', 'U17', 'U18/19'],
    teamsList: ['U15 ECNL', 'U15 ECNL RL', 'U16 ECNL', 'U16 ECNL RL', 'U17 ECNL', 'U17 ECNL RL', 'U18/19 ECNL', 'U18/19 ECNL RL'],
    name: 'League Cup @ PDA Blue', dates: 'Sun, Dec 13, 2026', location: 'PDA Blue, New Jersey', venue: PDA_COMPLEX,
    note: 'Played Sun, Dec 13, 2026. Away game at PDA Blue, NJ. All teams also have a home League Cup game Saturday, Dec 12 (vs Match Fit) in Maryland. Overnight rule applies: U15 and U16 teams (kickoff before 1:00 PM) stay Saturday night; U17 and U18/19 teams travel Sunday morning. Kickoffs below from Athlete One: ECNL teams on Field 5, RL teams on Field 3.',
    // Harry, Tue Dec 8: the 1:00 PM NJ rule applies to this weekend. 2:00 and 4:00 PM kickoffs travel Sunday.
    // Times from the PlayMetrics team calendars (League Cup schedules activated in A1, Aug 27).
    games: [
      { team: 'U16 ECNL', time: '10:00 AM · Field 5', overnight: true },
      { team: 'U16 ECNL RL', time: '10:00 AM · Field 3', overnight: true },
      { team: 'U15 ECNL', time: '12:00 PM · Field 5', overnight: true },
      { team: 'U15 ECNL RL', time: '12:00 PM · Field 3', overnight: true },
      { team: 'U17 ECNL', time: '2:00 PM · Field 5', overnight: false },
      { team: 'U17 ECNL RL', time: '2:00 PM · Field 3', overnight: false },
      { team: 'U18/19 ECNL', time: '4:00 PM · Field 5', overnight: false },
      { team: 'U18/19 ECNL RL', time: '4:00 PM · Field 3', overnight: false },
    ],
    teams: [] },

  // ================= Jefferson Cup — youngers weekend =================
  { no: 26, sortDate: '2027-03-06', ages: ['U10', 'U11', 'U12', 'U13', 'U14'],
    teamsList: ['U10 Red', 'U11 Pre-ECNL', 'U11 Pre-ECNL RL', 'U12 Pre-ECNL', 'U12 South Calvert', 'U12 South Charles', 'U13 ECNL', 'U13 ECNL RL', 'U14 ECNL', 'U14 ECNL RL'],
    confirmed: true, action: true, travel: 'drive',
    league: 'Tournament', name: 'Jefferson Cup (Youngers)', dates: 'Mar 6–7, 2027 (Sat–Sun)', location: 'Richmond, VA',
    note: 'Teams: U10 Red, U11 Pre-ECNL, U11 Pre-ECNL RL, U12 Pre-ECNL, U12 South Calvert, U12 South Charles, U13 ECNL, U13 ECNL RL, U14 ECNL, U14 ECNL RL. All teams book through 288 Travel. Hotel blocks for U12 South Calvert, U12 South Charles and U13 ECNL RL are open until Mon, Jan 4, 2027. U12 South Charles: the team hotel changed on Wed, Dec 30 from the Avid Hotel Richmond North to the DoubleTree by Hilton Richmond Airport. Booking help: 288 Travel, (804) 476-0511 ext. 4, RUSupport@288travel.com, Mon–Fri 8 AM–6 PM ET; reference your Group ID.',
    teams: [
      { team: 'U10 Red', bookDeadline: 'Tue, Dec 22 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00970125', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970125',
        hotels: [
          { name: 'Courtyard by Marriott Richmond West', address: '6400 West Broad Street, Richmond, VA 23230', rooms: '5 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970125' },
          { name: 'Candlewood Suites Richmond West Broad', address: '2100 Dickens Road, Richmond, VA 23230', rooms: '6 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970125' },
        ] },
      { team: 'U11 Pre-ECNL', bookDeadline: 'Tue, Dec 22 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00970046', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970046',
        hotels: [
          { name: 'Holiday Inn Express Richmond Airport', address: '491 International Center Dr, Sandston, VA 23150', rooms: '15 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970046' },
        ] },
      { team: 'U11 Pre-ECNL RL', bookDeadline: 'Tue, Dec 22 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00970081', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970081',
        hotels: [
          { name: 'Sheraton Richmond Airport Hotel', address: '5501 Eubank Road, Sandston, VA 23150', rooms: '15 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970081' },
        ] },
      { team: 'U12 Pre-ECNL', bookDeadline: 'Tue, Dec 22 @ 6:30 AM ET',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00970053', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970053',
        hotels: [
          { name: 'Homewood Suites by Hilton Richmond Airport', address: '5996 Audubon Dr, Sandston, VA 23150', rooms: '14 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970053' },
        ] },
      { team: 'U12 South Calvert', bookDeadline: 'Mon, Jan 4 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00988463', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00988463',
        hotels: [
          { name: 'Hilton Garden Inn Richmond Airport', address: '441 International Center Dr, Sandston, VA 23150', rooms: '6 room nights held', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00988463' },
          { name: 'Holiday Inn Express Richmond Airport', address: '491 International Center Dr, Sandston, VA 23150', rooms: '10 room nights held', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00988463' },
        ] },
      { team: 'U12 South Charles', bookDeadline: 'Mon, Jan 4 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00989046', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00989046',
        hotels: [
          { name: 'DoubleTree by Hilton Richmond Airport', address: '445 International Center Dr, Sandston, VA 23150', rooms: '13 rooms (2 queen beds)', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00989046' },
        ] },
      { team: 'U13 ECNL', bookDeadline: 'Tue, Dec 22 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00970062 · G-00970106', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970062',
        hotels: [
          { name: 'Holiday Inn Express and Suites Chester', address: '1911 West Hundred Road, Chester, VA 23836', rooms: '14 rooms · Group G-00970062', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970062' },
          { name: 'Homewood Suites by Hilton Richmond - Chester', address: '12810 Old Stage Road, Chester, VA 23836', rooms: '5 rooms · Group G-00970106', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970106' },
        ] },
      { team: 'U13 ECNL RL', bookDeadline: 'Mon, Jan 4 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00988393', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00988393',
        hotels: [
          { name: 'Hyatt Select Williamsburg', address: '600 Bypass Road, Williamsburg, VA 23185', rooms: '19 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00988393' },
        ] },
      { team: 'U14 ECNL', bookDeadline: 'Tue, Dec 22 @ 11:59 PM PT',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00970071', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970071',
        hotels: [
          { name: 'Hyatt Select Richmond Chester', address: '13148 Kingston Ave, Chester, VA 23836', rooms: '17 rooms', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970071' },
        ] },
      { team: 'U14 ECNL RL', bookDeadline: 'Sat, Dec 19 @ 11:59 PM PT (G-00962973) · Tue, Dec 22 @ 11:59 PM PT (G-00970153)',
        arrivalDate: 'Fri, Mar 5 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00962973 · G-00970153', hotelLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00962973',
        hotels: [
          { name: 'TRU by Hilton Thornburg', address: '6524 Dominion Raceway Ave, Woodford, VA 22580', rooms: '9 rooms · Group G-00962973 · book by Sat, Dec 19', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00962973' },
          { name: 'TRU by Hilton Thornburg', address: '6524 Dominion Raceway Ave, Woodford, VA 22580', rooms: '2 rooms · Group G-00970153 · book by Tue, Dec 22', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970153' },
          { name: 'Comfort Suites Fredericksburg South', address: '4615 Southpoint Parkway, Fredericksburg, VA 22407', rooms: '5 rooms · Group G-00970153 · book by Tue, Dec 22', bookLink: 'https://app.eventpipe.com/event/08a5a6d6-a3da-4628-a56d-e9e721703456/search/G-00970153' },
        ] },
    ] },

  // ================= PA Classics — Premier (Dec) =================
  { no: 27, sortDate: '2026-12-12', ages: ['U15', 'U16'], teamsList: ['U15 Premier', 'U16 Premier'], confirmed: false, action: false, closed: true, travel: 'drive',
    league: 'Showcase', name: 'PA Classics Winter College Showcase', dates: 'Dec 12–13, 2026 (Sat–Sun)', location: 'Lancaster, PA',
    note: 'Premier teams only. Hotel blocks held through Halpern Travel; U15 Premier block released Tue, Nov 24. U16 Premier: the Friday and Saturday blocks were merged Nov 23 into Group G-00911039, released Wed, Nov 25. Booking help: Halpern Travel, (888) 640-6400, reservations@halperntravel.com, Mon–Fri 8:30 AM–5:30 PM ET; reference your Group ID.',
    teams: [
      { team: 'U15 Premier', bookDeadline: 'Closed — block released Tue, Nov 24',
        arrivalDate: 'Fri, Dec 11 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00910602', hotelLink: PAC_U15PREM_BOOKING,
        hotels: [
          { name: 'Comfort Inn & Suites Lancaster County North', address: 'Denver, PA', rooms: '15 Two Double Bed Rooms · $135/night plus tax', bookLink: PAC_U15PREM_BOOKING },
        ] },
      { team: 'U16 Premier', bookDeadline: 'Closed — block released Wed, Nov 25',
        arrivalDate: 'Fri, Dec 11 (night before)', nights: '2 · Fri·Sat',
        teamCode: 'Group G-00911039', hotelLink: PAC_U16PREM_SAT_BOOKING,
        hotels: [
          { name: 'Comfort Inn & Suites Lancaster County North', address: 'Denver, PA', rooms: 'Two Double Bed Rooms · Group G-00911039 covers Friday and Saturday nights', bookLink: PAC_U16PREM_SAT_BOOKING },
        ] },
    ] },
]
