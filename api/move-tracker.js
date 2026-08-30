// Vercel serverless: GET /api/move-tracker
// Requires env KINGSHOT_API_KEY
// Optional KINGSHOT_API_BASE_URL (default https://api.mightpulse.com/v1)

const SEED = {"kingdomId": "2362", "fromTag": "SVR", "toTag": "TFU", "movers": [{"primeRank": 1, "name": "TH31〆AND0NLY", "power": 50688420, "hq": 30, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 3, "name": "numaan", "power": 42076633, "hq": 29, "role": "R5", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 7, "name": "SirDrizALot", "power": 32380295, "hq": 26, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 8, "name": "Scrumdiddly", "power": 30802425, "hq": 26, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 9, "name": "Bones", "power": 27502326, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 10, "name": "Dark", "power": 27012117, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 12, "name": "Nyx", "power": 24314667, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 13, "name": "LLÚVATAR", "power": 23491613, "hq": 24, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 14, "name": "jersniper", "power": 23326941, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 15, "name": "亗k4", "power": 22958520, "hq": 26, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 16, "name": "MistyDawn", "power": 22780629, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 17, "name": "StrokerAce", "power": 22384081, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 20, "name": "СИВИЙ", "power": 20862259, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 21, "name": "ZAYGIIII", "power": 20834873, "hq": 26, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 22, "name": "HealthCareCeo", "power": 20738428, "hq": 25, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 23, "name": "GIOTTOMAN", "power": 20205911, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 24, "name": "EZZELDEEN", "power": 20174783, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 25, "name": "Moana", "power": 20035392, "hq": 25, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 26, "name": "Lancelot", "power": 19996410, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 27, "name": "Sazabi", "power": 19876881, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 30, "name": "niky", "power": 19372115, "hq": 25, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 31, "name": "gan423", "power": 19321961, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 34, "name": "Roman", "power": 18775994, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 36, "name": "蛋蛋不吃蛋", "power": 18598308, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 37, "name": "I'm just a guy", "power": 18583236, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 44, "name": "SirNil", "power": 17823533, "hq": 24, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 45, "name": "Riddle", "power": 17736160, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 46, "name": "MrClay", "power": 17524814, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 48, "name": "Lord Raven", "power": 17375176, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 49, "name": "Popzy", "power": 17266432, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 52, "name": "큰형님", "power": 17103232, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 54, "name": "GANDALF", "power": 16974287, "hq": 24, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 55, "name": "MEEDO", "power": 16815120, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 56, "name": "Prymitive", "power": 16811592, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 59, "name": "Dangerdog", "power": 16742687, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 61, "name": "RubTumpkins", "power": 16631622, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 62, "name": "ZiriKiller", "power": 16617385, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 63, "name": "McSekanlı", "power": 16499157, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 64, "name": "Zitos", "power": 16416359, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 65, "name": "Thelordduke", "power": 16375134, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 66, "name": "Joyboy", "power": 16336926, "hq": 22, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 68, "name": "Odysseus", "power": 16143243, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 69, "name": "Amira", "power": 16081169, "hq": 22, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 70, "name": "IsLena", "power": 16033470, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 72, "name": "rodan_22", "power": 15974557, "hq": 22, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 76, "name": "Lordihno", "power": 15842285, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 79, "name": "holy lord", "power": 15702290, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 85, "name": "Ⓢⓚⓨ", "power": 15399723, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 88, "name": "ALİK", "power": 15282456, "hq": 24, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 89, "name": "Baus Hawg", "power": 15266008, "hq": 22, "role": "R2", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 92, "name": "zhongyu", "power": 14830200, "hq": 20, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 99, "name": "AthenaX", "power": 13217985, "hq": 23, "role": "R3", "from": "SVR", "to": "TFU", "origin": "SVR"}, {"primeRank": 100, "name": "Beastiee", "power": 11793748, "hq": 22, "role": "R4", "from": "SVR", "to": "TFU", "origin": "SVR"}], "tfuMembers": [{"primeRank": 2, "name": "Yo Pappa", "power": 43565385, "hq": 30, "role": "R4", "origin": "TFU"}, {"primeRank": 4, "name": "Elgnro", "power": 38906777, "hq": 26, "role": "R3", "origin": "TFU"}, {"primeRank": 5, "name": "Vizuru", "power": 36363899, "hq": 27, "role": "R3", "origin": "TFU"}, {"primeRank": 6, "name": "TheyFearMe", "power": 33048805, "hq": 30, "role": "R5", "origin": "TFU"}, {"primeRank": 11, "name": "kivgrad", "power": 25055950, "hq": 25, "role": "R3", "origin": "TFU"}, {"primeRank": 18, "name": "บักTui", "power": 21772749, "hq": 25, "role": "R3", "origin": "TFU"}, {"primeRank": 19, "name": "라지카쵸리", "power": 21051409, "hq": 25, "role": "R3", "origin": "TFU"}, {"primeRank": 28, "name": "DutyFree", "power": 19577295, "hq": 25, "role": "R4", "origin": "TFU"}, {"primeRank": 29, "name": "Satpol PP", "power": 19457412, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 32, "name": "مهدی", "power": 19241501, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 33, "name": "~Zew~", "power": 18792997, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 35, "name": "SNØW BERK", "power": 18738465, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 38, "name": "KOR T380", "power": 18485746, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 39, "name": "CARTEL SPARTANs", "power": 18226399, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 40, "name": "WOOD", "power": 17935588, "hq": 26, "role": "R4", "origin": "TFU"}, {"primeRank": 41, "name": "AKA", "power": 17918030, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 42, "name": "PAPITO", "power": 17890618, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 43, "name": "Wandi", "power": 17844282, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 47, "name": "DancingD", "power": 17468590, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 50, "name": "Choi", "power": 17187724, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 51, "name": "Simba", "power": 17112202, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 53, "name": "wolf leon", "power": 17003415, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 57, "name": "幻海航行", "power": 16810002, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 58, "name": "BilboSwaggins", "power": 16799219, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 60, "name": "kilord", "power": 16643521, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 67, "name": "SaintM", "power": 16178582, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 71, "name": "Thorrr", "power": 16007151, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 73, "name": "Karont", "power": 15943713, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 74, "name": "Jonna", "power": 15890234, "hq": 24, "role": "R4", "origin": "TFU"}, {"primeRank": 75, "name": "GoDST0rM", "power": 15889862, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 77, "name": "Lion of Judah", "power": 15783631, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 78, "name": "Lord Hero Kaspo", "power": 15730744, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 80, "name": "bayo Angin", "power": 15689816, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 81, "name": "Mathi201015", "power": 15677785, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 82, "name": "EriktheRed", "power": 15672433, "hq": 25, "role": "R3", "origin": "TFU"}, {"primeRank": 83, "name": "zepi", "power": 15663888, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 84, "name": "Gurrburr", "power": 15521703, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 86, "name": "saeed afshar zad", "power": 15355288, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 87, "name": "ATK615", "power": 15344270, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 90, "name": "Anayble", "power": 14948611, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 91, "name": "Billyyinyin", "power": 14892252, "hq": 24, "role": "R3", "origin": "TFU"}, {"primeRank": 93, "name": "Estyfisherman", "power": 14666421, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 94, "name": "faraz12", "power": 14429763, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 95, "name": "Eliassito99", "power": 14067394, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 96, "name": "gguugguu", "power": 14055114, "hq": 23, "role": "R3", "origin": "TFU"}, {"primeRank": 97, "name": "Victer", "power": 13687906, "hq": 22, "role": "R3", "origin": "TFU"}, {"primeRank": 98, "name": "mtrixx", "power": 13224499, "hq": 24, "role": "R3", "origin": "TFU"}]};

function normalizeName(name) {
  return String(name || "")
    .replace(/[\u00a0\u2000-\u200b\ufeff]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLocaleLowerCase("en");
}

function formatPower(n) {
  if (n >= 1e9) return `${Number((n / 1e9).toFixed(2))}B`;
  if (n >= 1e6) return `${Number((n / 1e6).toFixed(1))}M`;
  if (n >= 1e3) return `${Number((n / 1e3).toFixed(1))}K`;
  return String(n);
}

function statusLabel(status, fromTag, toTag) {
  if (status === "yet_to_move") return `Yet to move to ${toTag}`;
  if (status === "tfu" || status === "moved" || status === "still_listed_both") return toTag;
  if (status === "not_found") return "Not found in either roster";
  return status;
}

async function fetchRoster(kingdomId, tag, apiKey, baseUrl) {
  const url = `${baseUrl}/alliances/${encodeURIComponent(kingdomId)}/${encodeURIComponent(tag)}?include=info,roster`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "X-Api-Key": apiKey,
      Accept: "application/json",
    },
  });
  const payload = await res.json().catch(() => null);
  if (!res.ok || !payload || payload.ok === false) {
    const msg = (payload && (payload.error || payload.message)) || `HTTP ${res.status} for [${tag}]`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  const members =
    payload.members ||
    payload.roster ||
    (payload.data && (payload.data.members || payload.data.roster)) ||
    [];
  return {
    members: Array.isArray(members) ? members : [],
    cachedAt: payload.cached_at ?? null,
    ageSeconds: payload.age_seconds ?? null,
    fresh: payload.fresh ?? null,
  };
}

function memberName(m) {
  return m.nick_name || m.nickname || m.name || m.player_name || m.username || "";
}

function memberPower(m) {
  const n = Number(m.power ?? m.player_power ?? m.total_power ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function memberHq(m) {
  const n = Number(m.town_center_level ?? m.tc_level ?? m.tc);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function memberRole(m) {
  return m.alliance_rank_label || m.rank_label || m.role || null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "GET") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const apiKey = (process.env.KINGSHOT_API_KEY || "").trim();
  if (!apiKey) {
    res.status(500).json({
      ok: false,
      error: "KINGSHOT_API_KEY is not set. Add it in Vercel Project Settings → Environment Variables.",
    });
    return;
  }

  const baseUrl = (process.env.KINGSHOT_API_BASE_URL || "https://api.mightpulse.com/v1").replace(/\/+$/, "");
  const kingdomId = (req.query.kingdomId || SEED.kingdomId || "2362").toString();
  const fromTag = (req.query.from || SEED.fromTag || "SVR").toString().toUpperCase();
  const toTag = (req.query.to || SEED.toTag || "TFU").toString().toUpperCase();

  try {
    const [fromRoster, toRoster] = await Promise.all([
      fetchRoster(kingdomId, fromTag, apiKey, baseUrl),
      fetchRoster(kingdomId, toTag, apiKey, baseUrl),
    ]);

    const fromByName = new Map();
    for (const m of fromRoster.members) fromByName.set(normalizeName(memberName(m)), m);
    const toByName = new Map();
    for (const m of toRoster.members) toByName.set(normalizeName(memberName(m)), m);

    const players = (SEED.movers || []).map((mover) => {
      const key = normalizeName(mover.name);
      const inFrom = fromByName.get(key) || null;
      const inTo = toByName.get(key) || null;
      let status;
      if (inTo && inFrom) status = "still_listed_both";
      else if (inTo) status = "moved";
      else if (inFrom) status = "yet_to_move";
      else status = "not_found";
      const live = inTo || inFrom;
      return {
        primeRank: mover.primeRank,
        name: mover.name,
        plannedPower: mover.power,
        plannedPowerLabel: formatPower(mover.power),
        hq: live ? memberHq(live) : mover.hq,
        role: live ? memberRole(live) || mover.role : mover.role,
        origin: "SVR",
        from: fromTag,
        to: toTag,
        status,
        statusLabel: statusLabel(status, fromTag, toTag),
        currentAlliance: inTo ? toTag : inFrom ? fromTag : null,
        livePower: live ? memberPower(live) : null,
        livePowerLabel: live ? formatPower(memberPower(live)) : null,
      };
    });

    const moverKeys = new Set((SEED.movers || []).map((m) => normalizeName(m.name)));
    for (const member of SEED.tfuMembers || []) {
      const key = normalizeName(member.name);
      if (moverKeys.has(key)) continue;
      const inFrom = fromByName.get(key) || null;
      const inTo = toByName.get(key) || null;
      const live = inTo || inFrom;
      let status;
      if (inTo) status = "tfu";
      else if (inFrom) status = "yet_to_move";
      else status = "not_found";
      players.push({
        primeRank: member.primeRank,
        name: member.name,
        plannedPower: member.power,
        plannedPowerLabel: formatPower(member.power),
        hq: live ? memberHq(live) : member.hq,
        role: live ? memberRole(live) || member.role : member.role,
        origin: "TFU",
        from: fromTag,
        to: toTag,
        status,
        statusLabel: statusLabel(status, fromTag, toTag),
        currentAlliance: inTo ? toTag : inFrom ? fromTag : null,
        livePower: live ? memberPower(live) : null,
        livePowerLabel: live ? formatPower(memberPower(live)) : null,
      });
    }

    players.sort((a, b) => (a.primeRank ?? 9999) - (b.primeRank ?? 9999));

    const counts = {
      total: players.length,
      yetToMove: players.filter((p) => p.status === "yet_to_move").length,
      moved: players.filter((p) => p.status === "moved" || p.status === "still_listed_both" || p.status === "tfu").length,
      tfu: players.filter((p) => p.status === "moved" || p.status === "still_listed_both" || p.status === "tfu").length,
      notFound: players.filter((p) => p.status === "not_found").length,
      svrMovers: (SEED.movers || []).length,
      tfuMembers: (SEED.tfuMembers || []).length,
    };

    res.status(200).json({
      ok: true,
      kingdomId,
      fromTag,
      toTag,
      retrievedAt: new Date().toISOString(),
      fromRoster: {
        memberCount: fromRoster.members.length,
        cachedAt: fromRoster.cachedAt,
        ageSeconds: fromRoster.ageSeconds,
        fresh: fromRoster.fresh,
        fromCache: false,
      },
      toRoster: {
        memberCount: toRoster.members.length,
        cachedAt: toRoster.cachedAt,
        ageSeconds: toRoster.ageSeconds,
        fresh: toRoster.fresh,
        fromCache: false,
      },
      counts,
      players,
      warnings: [],
    });
  } catch (error) {
    res.status(error.status && Number.isFinite(error.status) ? error.status : 502).json({
      ok: false,
      error: error.message || "Failed to fetch Kingshot rosters",
      source: "kingshot",
    });
  }
};
