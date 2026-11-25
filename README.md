# Mad City / McMurdo

A live side-by-side weather comparison: **Madison, Wisconsin** on the left and
**Lake Bonney** in Antarctica's McMurdo Dry Valleys on the right. Each side shows
air temperature (with wind chill), wind speed and solar radiation (with day length),
each with a 24-hour trend line, and a line
across the top says how much colder (or warmer) it feels at Lake Bonney right now.

The page works on phones, desktops and large lobby displays, and can be embedded
in WordPress via an iframe (it reports its height to the parent page).

> **Provisional data.** The Lake Bonney readings are near-real-time values straight
> from the field logger. They have not been quality-controlled and may contain
> sensor errors or gaps. For research use, please use the published,
> quality-controlled datasets from the
> [MCM LTER data catalog](https://mcm.lternet.edu/data/) instead.

## Data sources

| Side | Station | Source | Updates |
|---|---|---|---|
| Madison | AOSS Tower, UW–Madison campus | [SSEC Metobs Data API](https://metobs.ssec.wisc.edu/api/data), 5-minute averages, data courtesy of SSEC/AOSS UW–Madison | Fetched every 5 minutes |
| Lake Bonney | MCM LTER met station BOYM (3 m height) | MCM logger proxy (`mcm-proxy.uwcfl.workers.dev`) | Logger uploads every 6 hours; fetched 6 h 10 min after the newest observation, then every 30 min until it arrives |

Because the Antarctic logger only uploads every 6 hours, **Lake Bonney's latest
reading can be up to ~6 hours old**. Each side shows its own "As of" time and how
long ago that was, in that station's local time (Madison: US Central; Lake Bonney:
UTC+13, the time the loggers keep year-round). Values older than 2 hours (Madison)
or 12 hours (Lake Bonney) are shown as a dash.

## Reading the display

- **Units** are °F and mph, with °C and m/s underneath.
- **Colours:** whichever side feels colder (by wind chill) is blue and the other red;
  within 1 °F, Madison is red and Lake Bonney blue.
- **Trend lines** cover the 24 hours up to each station's latest reading. Both sides
  of a row share one y-scale, so the lines can be compared directly.
  The temperature graphs have a dashed line at freezing (32 °F) whenever it falls
  within the graph's range.
- **Wind direction** is the compass point the wind blows *from*; the arrow points
  the way it's blowing.
- **Wind chill** uses the US NWS / Environment Canada (2001) formula. It only
  applies at or below 50 °F (10 °C) with wind above 3 mph (4.8 km/h); otherwise it
  equals the air temperature. It's shown as "Feels like" in a solid box under the
  air temperature, in that side's colour. The formula
  assumes wind measured at 10 m; Lake Bonney's anemometer is at 3 m, so its wind
  chill is slightly milder than a standard one would be.
- **Solar radiation** is incoming shortwave (W/m²); small negative night-time
  readings are shown as 0. **Day length** under it is today's sunrise-to-sunset
  time at the station's latitude, calculated from the date (24 hours in polar day).
- **Outlines** beside each name show Wisconsin and Antarctica, with a dot at the
  station (US Census and Natural Earth boundaries, simplified).
- **The comparison line** at the top uses wind chill ("feels like") from each
  side's latest reading.

## Running it locally

    python3 -m http.server 8000

Then open <http://localhost:8000/>. Madison's data loads from anywhere, but the MCM
proxy only answers pages served from `https://mcmlter.github.io`, so locally Lake
Bonney will show "Couldn't load data". Add `?demo` to the URL for synthetic data
on both sides.

## Changing things

Everything adjustable is in `config.js`: the two stations (to switch the Antarctic
side to another MCM met station, change `url` to `…/met/<code>` and the names),
refresh timing, freshness limits, the trend window, units' minimum chart range and
the wind-chill colour threshold.

| File | What it is |
|---|---|
| `index.html` | Page shell, header and footer credits |
| `config.js` | Stations and settings |
| `app.js` | Fetching, wind chill, day length, rendering |
| `outlines.js` | Wisconsin and Antarctica outline shapes |
| `style.css` | Layout and styling |
| `img/` | MCM LTER logo and app icons |
