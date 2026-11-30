"""Refresh the public, country-level visitor snapshot without recording a visit."""

import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
SNAPSHOT = ROOT / "_data" / "visitor_stats.json"
API = "https://liveflagcounter.com/api/stats/tK2060VI?range=all"


def normalize(data):
    if data.get("counter") != "tK2060VI":
        raise ValueError("Unexpected visitor counter")
    totals = {}
    for key in ("visitors", "pageviews", "countries"):
        value = data["kpis"][key]["value"]
        if type(value) is not int or value < 0:
            raise ValueError("Invalid visitor total")
        totals[key] = value
    countries = []
    for country in data["countries"]:
        code = country["code"]
        if not isinstance(code, str) or len(code) != 2 or not code.isalpha():
            raise ValueError("Invalid country code")
        entry = {"code": code.upper(), "name": str(country["name"])}
        for key in ("visitors", "pageviews"):
            value = country[key]
            if type(value) is not int or value < 0:
                raise ValueError("Invalid country count")
            entry[key] = value
        countries.append(entry)
    return {
        "updated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "totals": totals,
        "countries": countries,
    }


def main():
    try:
        request = Request(API, headers={"User-Agent": "BosongHomepage/1.0", "Accept": "application/json"})
        with urlopen(request, timeout=25) as response:
            snapshot = normalize(json.load(response))
        SNAPSHOT.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print("Updated visitor map:", snapshot["totals"])
    except (OSError, ValueError, KeyError, TypeError) as error:
        if not SNAPSHOT.exists():
            raise
        # Retain the dated, last-known snapshot if the provider is unavailable.
        print(f"Visitor data unavailable; keeping the saved snapshot ({type(error).__name__}).", file=sys.stderr)


if __name__ == "__main__":
    main()
