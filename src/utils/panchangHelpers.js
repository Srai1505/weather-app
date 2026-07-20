
import { getPanchangam, getFestivals, Observer, tithiNames, nakshatraNames } from "@ishubhamx/panchangam-js";

const DEFAULT_OBSERVER = new Observer(28.6139, 77.209, 216);
const IST_OFFSET_MINUTES = 330; // India Standard Time = UTC+5:30

export function getDayPanchang(date) {
  const panchang = getPanchangam(date, DEFAULT_OBSERVER, { timezoneOffset: IST_OFFSET_MINUTES });

  const tithiName = tithiNames[panchang.tithi];
  const nakshatraName = nakshatraNames[panchang.nakshatra];

  const isPradosh = tithiName === "Trayodashi";
  const isEkadashi = tithiName === "Ekadashi";
  const isPurnimaOrAmavasya = tithiName === "Purnima" || tithiName === "Amavasya";

  const festivals = getFestivals({
    date,
    observer: DEFAULT_OBSERVER,
    sunrise: panchang.sunrise,
    masa: panchang.masa,
    paksha: panchang.paksha,
    vara: panchang.vara,
    timezoneOffset: IST_OFFSET_MINUTES,
  });

  return {
    tithiName,
    paksha: panchang.paksha, // "Shukla" ya "Krishna"
    nakshatraName,
    masaName: panchang.masa?.name || "", // Hindu month
    samvatYear: panchang.samvat?.vikram, 
    ritu: panchang.ritu, // Season
    isPradosh,
    isEkadashi,
    isPurnimaOrAmavasya,
    festivals: festivals.map((f) => f.name), 
  };
}

const cache = new Map();

export function getCachedDayPanchang(date) {
  const key = date.toISOString().slice(0, 10); // "YYYY-MM-DD" format
  if (!cache.has(key)) {
    cache.set(key, getDayPanchang(date));
  }
  return cache.get(key);
}
