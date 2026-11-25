/* =============================================================
   Mad City / McMurdo — config.js
   Everything you're likely to want to tweak lives here.
   ============================================================= */

'use strict';

const CONFIG = {
  trendHours: 24,             // trend line + range window, back from each site's latest observation
  fetchTimeoutSeconds: 15,    // give up on a request after this (it's retried on the next refresh)

  // Logo shown in the footer credit. Set to null to hide it.
  logoImage: 'img/MCM_bigger_better_trans.png',
};

// ─── The two sides (left, right) ─────────────────────────────
// source:      'ssec' (SSEC Metobs API) or 'mcm' (MCM LTER logger proxy)
// fields:      where to find air temperature (°C), wind speed (m/s) and wind
//              direction (° from) in that source
// timeZone:    IANA zone for observation times; tzLabel overrides the zone's
//              own short name (e.g. the loggers' fixed "UTC+13")
// freshHours:  values older than this (from now) are shown as a dash
// refresh:     how often to ask for new data (see dueAt() in app.js)
const SITES = [
  {
    key: 'madison',
    name: 'Madison',
    place: 'Wisconsin, USA',
    detail: 'AOSS Tower, UW–Madison',
    source: 'ssec',
    url: 'https://metobs.ssec.wisc.edu/api/data.json',
    symbols: { temp: 'aoss.tower.air_temp', wind: 'aoss.tower.wind_speed', dir: 'aoss.tower.wind_direction' },
    interval: '5m',
    timeZone: 'America/Chicago',
    freshHours: 2,
    // Live data: new 5-minute averages appear continuously.
    refresh: { everyMinutes: 5 },
  },
  {
    key: 'boym',
    name: 'Lake Bonney',
    place: 'McMurdo Dry Valleys, Antarctica',
    detail: 'MCM LTER met station BOYM',
    source: 'mcm',
    url: 'https://mcm-proxy.uwcfl.workers.dev/met/boym',
    fields: { temp: 'air_temp_3m', wind: 'wind_spd_avg', dir: 'wind_direction' },
    timeZone: 'Etc/GMT-13',     // fixed UTC+13 like the loggers (IANA sign is inverted)
    tzLabel: 'UTC+13',
    loggerUtcOffset: '+13:00',  // used only if a timestamp arrives without an offset
    freshHours: 12,
    // The logger uploads every 6 hours: don't ask again until 6 h 10 min after
    // the newest observation, then every 30 min until the upload arrives.
    refresh: { updateHours: 6, graceMinutes: 10, lateMinutes: 30, noDataHours: 1, errorMinutes: 10 },
  },
];

// ─── Tiles, top to bottom on each side ───────────────────────
// unit / alt = headline and secondary units. minSpan (headline units) is the
// smallest y-range a trend line draws, so sensor noise doesn't look like a trend.
// Both sides share one y-scale per tile so the lines can be compared directly.
// mark = dashed reference line on the trend (headline units), shown when in range.
const TILES = [
  { id: 'temp', label: 'Air Temperature', unit: '°F', alt: '°C', digits: 1, minSpan: 4, mark: { value: 32, label: 'freezing' } },
  { id: 'wind', label: 'Wind Speed', unit: 'mph', alt: 'm/s', digits: 1, minSpan: 5 },
  // veryCold (°C): the "colder than the air" pill turns solid blue at or below this.
  { id: 'chill', label: 'Wind Chill', unit: '°F', alt: '°C', digits: 1, minSpan: 4, mark: { value: 32, label: 'freezing' }, veryCold: -25 },
];
