# thailand-dtv-rules

Zero-dependency JavaScript/TypeScript library and structured dataset (`data/dtv-rules.json` & `data/dtv-rules.csv`) for the **Destination Thailand Visa (DTV)**—covering inclusive 180-day stay milestones, +180-day extension dates, first 90-day TM47 checkpoint, and the 3 official eligibility tracks.

- **Interactive DTV Stay Calculator (EN / ZH / JA / RU):** [ThaiVisa.net DTV Calculator](https://thaivisa.net/tools/dtv-calculator/)

## Usage

```js
import { dtvStay, getDtvTrack } from 'thailand-dtv-rules';

console.log(dtvStay('2026-01-01'));
// {
//   entryDate: "2026-01-01",
//   firstTm47Date: "2026-03-31",
//   day180: "2026-06-29",
//   extendedDay360: "2026-12-26",
//   initialDays: 180,
//   extendedDays: 360
// }

console.log(getDtvTrack('workcation'));
```

## License

MIT © [ThaiVisa.net](https://thaivisa.net/)
