# STS-ACID — parameters

Every parameter the host sees, in host order (the order is the parameter id: `dsp/AcidParams.h`). Ranges are in the
parameter's own units; the interface may show some of them in friendlier ones (a cutoff in Hz, a time in ms).
All 99 are automatable and saved with your project.

- [Global](#global)
- [Sequencer](#sequencer)
- [Steps](#steps)

## Global

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 0 | Tune | −12 … 12 st | 0 st |
| 1 | Cutoff | 0 … 100 % | 35 % |
| 2 | Resonance | 0 … 100 % | 60 % |
| 3 | Env Mod | 0 … 100 % | 60 % |
| 4 | Decay | 0 … 100 % | 35 % |
| 5 | Accent | 0 … 100 % | 60 % |
| 6 | Sub Osc | 0 … 100 % | 40 % |
| 7 | Drive | 0 … 100 % | 0 % |
| 8 | Tone | 0 … 100 % | 60 % |
| 9 | Volume | 0 … 100 % | 58 % |
| 10 | Swing | 0 … 100 % | 0 % |
| 11 | Gate Length | 5 … 95 % | 55 % |
| 12 | Waveform | Saw · Square | Saw |
| 13 | Extend | Off · On | Off |
| 14 | Octave | 0 · -1 · -2 | -1 |
| 17 | Free Tempo | 40 … 220 | 126 |
| 18 | Steps | 1 … 16 | 16 |

## Sequencer

| # | Parameter | Range | Default |
|--:|:--|:--|:--|
| 15 | Sequencer | Off · On | Off |
| 16 | Sequencer Sync | Free · Host | Host |

## Steps

The pattern lives in 80 parameters, 5 per step, so a host can automate it. Each cell is the
parameter id and its default.

- **Note** — C · C# · D · D# · E · F · F# · G · G# · A · A# · B · C+
- **Octave** — -1 · 0 · +1
- **Accent** — Off · On
- **Slide** — Off · On
- **Gate** — Off · On

| Step | Note | Octave | Accent | Slide | Gate |
|--:|:--|:--|:--|:--|:--|
| 1 | #19 · C | #20 · 0 | #21 · Off | #22 · Off | #23 · On |
| 2 | #24 · C | #25 · 0 | #26 · On | #27 · Off | #28 · On |
| 3 | #29 · C | #30 · +1 | #31 · Off | #32 · Off | #33 · On |
| 4 | #34 · C | #35 · 0 | #36 · Off | #37 · Off | #38 · On |
| 5 | #39 · D# | #40 · 0 | #41 · Off | #42 · On | #43 · On |
| 6 | #44 · F | #45 · 0 | #46 · Off | #47 · Off | #48 · On |
| 7 | #49 · C | #50 · 0 | #51 · Off | #52 · Off | #53 · On |
| 8 | #54 · A# | #55 · -1 | #56 · On | #57 · Off | #58 · On |
| 9 | #59 · C | #60 · 0 | #61 · Off | #62 · Off | #63 · On |
| 10 | #64 · C | #65 · +1 | #66 · Off | #67 · Off | #68 · On |
| 11 | #69 · G | #70 · 0 | #71 · Off | #72 · Off | #73 · On |
| 12 | #74 · C | #75 · 0 | #76 · Off | #77 · Off | #78 · Off |
| 13 | #79 · C | #80 · 0 | #81 · Off | #82 · Off | #83 · On |
| 14 | #84 · C | #85 · +1 | #86 · Off | #87 · On | #88 · On |
| 15 | #89 · C | #90 · +1 | #91 · Off | #92 · Off | #93 · On |
| 16 | #94 · D# | #95 · 0 | #96 · On | #97 · Off | #98 · On |

[← back to the README](../README.md)
