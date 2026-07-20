export function isDayTime(current) {
  if (!current?.sys?.sunrise || !current?.sys?.sunset) return true;
  const now = current.dt;
  return now >= current.sys.sunrise && now < current.sys.sunset;
}
