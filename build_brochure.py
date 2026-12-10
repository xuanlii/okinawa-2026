#!/usr/bin/env python3
"""
Generate a magazine-grade 9-page A4 Editorial Itinerary Brochure (HTML + PDF)
for the 2026/12 Okinawa 5-Day Road Trip from data.js using macOS jsc + Headless Chrome CDP.

Strict Privacy Guarantee:
- Reads data.js in its default locked state (never decrypts SENSITIVE_VAULT).
- Masks Ocean Tree street address, exact coordinates, MapCode, and ChicTrip short link.
- Verifies zero plaintext sensitive leaks and zero page overflow before finalizing.

Print Reliability Note:
- Uses crisp inline vector SVG icons instead of bitmap Apple Color Emoji glyphs so
  Headless Chrome Skia PDF compositor renders all fonts cleanly without choking.
"""

import base64
import html
import http.server
import io
import json
import math
import os
import re
import shutil
import socket
import socketserver
import struct
import subprocess
import tempfile
import threading
import time
import urllib.parse
import urllib.request
from PIL import Image

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DIST_DIR = os.path.join(BASE_DIR, "dist")
HTML_OUT = os.path.join(DIST_DIR, "okinawa-trip-2026-brochure.html")
PDF_ROOT_OUT = os.path.join(BASE_DIR, "2026沖繩5天4夜自駕行程手冊.pdf")
PDF_DIST_OUT = os.path.join(DIST_DIR, "okinawa-trip-2026-brochure.pdf")

JSC_BIN = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
CHROME_BIN = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
SITE_URL = "https://xuanlii.github.io/okinawa-2026/"

EMOJI_STRIP_RE = re.compile(r"[\U0001F000-\U0001FAFF\u2300-\u23FF\u2600-\u27BF\uFE0E\uFE0F\u200D]+")

# Clean Lucide-inspired monochrome inline SVG vector icons (safe for Skia printToPDF)
SVG_ICONS = {
    "pin": '<path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
    "car": '<path d="M5 17h14v-5l-2-5H7L5 12v5z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>',
    "walk": '<circle cx="13" cy="4.5" r="1.8"/><path d="M9 20l2-6 3 2v4M10 10l3-2 3 3 2 1"/>',
    "lock": '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    "plane": '<path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>',
    "food": '<path d="M4 3v7a2 2 0 0 0 2 2h1v9M8 3v9M16 3v18M16 3c2.5 0 4 2 4 5s-1.5 4-4 4"/>',
    "shop": '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    "temple": '<path d="M3 8h18M5 12h14M7 8v12M17 8v12M4 20h16M2 5l10 2 10-2"/>',
    "home": '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z"/><path d="M9 21v-7h6v7"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
    "scale": '<path d="M12 3v18M5 7h14M3 14l2-7 2 7a2 2 0 0 1-4 0zM17 14l2-7 2 7a2 2 0 0 1-4 0z"/>',
    "fuel": '<rect x="4" y="4" width="10" height="16" rx="1.5"/><path d="M14 9h2.5a1.5 1.5 0 0 1 1.5 1.5V17a2 2 0 0 0 2 2V9l-3-3M6.5 8h5v4h-5z"/>',
    "card": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    "plug": '<path d="M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0V8zM12 17v4"/>',
    "shirt": '<path d="M8 4l-5 3 2 4 3-1v10h8V10l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
    "bag": '<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
    "flower": '<circle cx="12" cy="12" r="2.5"/><path d="M12 4a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5zM19 9.5a2.5 2.5 0 0 1-4.5 1.5M16.5 18a2.5 2.5 0 0 1-3-3.5M7.5 18a2.5 2.5 0 0 0 3-3.5M5 9.5a2.5 2.5 0 0 0 4.5 1.5"/>',
}


def svg_icon(name, size=10):
    paths = SVG_ICONS.get(name, SVG_ICONS["pin"])
    return (
        f'<svg class="ico" width="{size}" height="{size}" viewBox="0 0 24 24" '
        f'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" '
        f'stroke-linejoin="round" aria-hidden="true">{paths}</svg>'
    )


def category_icon_name(category):
    return {
        "food": "food",
        "shopping": "shop",
        "attraction": "temple",
        "transport": "car",
        "hotel": "home",
    }.get(category, "pin")


def strip_emojis(text):
    return EMOJI_STRIP_RE.sub("", str(text or "")).strip()


def h(text):
    return html.escape(strip_emojis(text), quote=True)


def load_trip_data():
    """Extract live itinerary & reference datasets directly from data.js via macOS JSC."""
    js_script = f"""
    load({json.dumps(os.path.join(BASE_DIR, "data.js"))});
    var payload = {{
      TRIP_METADATA: TRIP_METADATA,
      DAY_SUMMARIES: DAY_SUMMARIES,
      SCHEDULE_ITEMS: SCHEDULE_ITEMS,
      PACKING_CHECKLIST_DATA: PACKING_CHECKLIST_DATA,
      TRAVEL_TIPS: TRAVEL_TIPS,
      CROSS_GEN_GUIDELINES: CROSS_GEN_GUIDELINES,
      OKINAWA_FLIGHTS: OKINAWA_FLIGHTS,
      DEFAULT_OKINAWA_FLIGHT_ID: DEFAULT_OKINAWA_FLIGHT_ID,
      SHOPPING_SPOT_GUIDES: SHOPPING_SPOT_GUIDES,
      SHOPPING_WISHLIST_DATA: SHOPPING_WISHLIST_DATA,
      KOKUSAI_PARKING_GUIDE: KOKUSAI_PARKING_GUIDE,
      LOCAL_EVENTS_ADVISORY: LOCAL_EVENTS_ADVISORY,
      TAX_FREE_APPS_GUIDE: TAX_FREE_APPS_GUIDE
    }};
    print(JSON.stringify(payload));
    """
    res = subprocess.run([JSC_BIN, "-e", js_script], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"Failed to evaluate data.js via jsc: {res.stderr}\n{res.stdout}")
    return json.loads(res.stdout)


def calc_distance_km(lat1, lon1, lat2, lon2):
    r = 6371.0
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (
        math.sin(dlat / 2) ** 2
        + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return r * c


def calculate_transit(from_item, to_item):
    """Mirror app.js transit algorithm (road factor 1.28, walking < 0.8 km, Naha 26 km/h vs 38 km/h)."""
    straight = calc_distance_km(from_item["lat"], from_item["lng"], to_item["lat"], to_item["lng"])
    road_dist = straight * 1.28
    touches_hotel = (
        from_item.get("spotId") == "spot-ocean-tree"
        or to_item.get("spotId") == "spot-ocean-tree"
    )
    if road_dist < 0.8:
        meters = max(50, round(road_dist * 1000))
        mins = max(1, round(meters / 75))
        return {
            "distanceKm": round(road_dist, 2),
            "meters": meters,
            "durationMins": mins,
            "isWalk": True,
            "touchesHotel": touches_hotel,
        }

    in_naha = (
        26.18 <= from_item["lat"] <= 26.25 and 127.65 <= from_item["lng"] <= 127.72
    ) or (
        26.18 <= to_item["lat"] <= 26.25 and 127.65 <= to_item["lng"] <= 127.72
    )
    avg_speed = 26 if in_naha else 38
    est_mins = max(4, round(3 + (road_dist / avg_speed) * 60))
    return {
        "distanceKm": round(road_dist, 1),
        "durationMins": est_mins,
        "isWalk": False,
        "touchesHotel": touches_hotel,
    }


def fmt_duration_short(mins):
    hrs, m = divmod(int(mins), 60)
    if hrs and m:
        return f"{hrs}h{m:02d}m"
    if hrs:
        return f"{hrs}h"
    return f"{m}m"


def fmt_total_mins(mins):
    hrs, m = divmod(int(round(mins)), 60)
    if hrs and m:
        return f"{hrs} 時 {m} 分"
    if hrs:
        return f"{hrs} 小時"
    return f"{m} 分"


def clean_short_title(name_zh):
    clean = strip_emojis(name_zh)
    stripped = re.sub(r"\s*[（(][^）)]*[）)]\s*", " ", clean).strip()
    return stripped or clean


def gmap_search_url(item):
    if item.get("spotId") == "spot-ocean-tree":
        return SITE_URL
    q = strip_emojis(item.get("googleQuery") or item.get("nameJa") or item.get("name") or item.get("nameZh"))
    return f"https://www.google.com/maps/search/?api=1&query={urllib.parse.quote(q)}"


def render_image_path(rel_path):
    if not rel_path:
        return "../images/spots/spot-naminoue-shrine.jpg"
    return f"../{rel_path.lstrip('/')}"


def category_badge_class(category):
    return {
        "food": "cat-food",
        "shopping": "cat-shopping",
        "attraction": "cat-attraction",
        "transport": "cat-transport",
        "hotel": "cat-hotel",
    }.get(category, "cat-default")


def build_css():
    return """
:root {
  --paper: #F3F5F4;
  --surface: #FFFFFF;
  --surface-soft: #EBF0F2;
  --ink: #11161A;
  --ink2: #2C353D;
  --mute: #4A5560;
  --hair: #D5DCE0;
  --indigo: #1E3A5F;
  --indigo-deep: #152B47;
  --indigo-soft: rgba(30, 58, 95, 0.08);
  --persimmon: #B34722;
  --persimmon-text: #8A2E0F;
  --persimmon-soft: rgba(179, 71, 34, 0.09);
  --sage: #1B5E3A;
  --sage-soft: rgba(27, 94, 58, 0.09);
  --font-sans: "Plus Jakarta Sans", "Noto Sans TC", "PingFang TC", -apple-system, sans-serif;
  --font-serif: "Fraunces", "Noto Serif TC", "Songti TC", Georgia, serif;
  --font-mono: "Google Sans Code", "SF Mono", "Noto Sans TC", monospace;
}

@page {
  size: A4 portrait;
  margin: 0;
}

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  background: #DCE2E5;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 9.5pt;
  line-height: 1.42;
  -webkit-font-smoothing: antialiased;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

a {
  color: inherit;
  text-decoration: none;
}

.ico {
  display: inline-block;
  vertical-align: -0.14em;
  flex-shrink: 0;
}

.sheet {
  width: 210mm;
  height: 297mm;
  margin: 12px auto;
  background: var(--paper);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 10mm 11.5mm 8mm;
  box-shadow: 0 12px 32px rgba(17, 22, 26, 0.14);
  page-break-after: always;
  break-after: page;
}

.sheet:last-child {
  page-break-after: auto;
  break-after: auto;
}

@media print {
  html, body {
    background: var(--paper);
  }
  .sheet {
    margin: 0;
    box-shadow: none;
  }
}

/* Running Top & Bottom Chrome (Pages 2-9) */
.sheet-top-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3.5px;
  background: linear-gradient(90deg, var(--indigo) 0%, var(--indigo) 72%, var(--persimmon) 72%, var(--persimmon) 100%);
}

.sheet-head {
  height: 6mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--hair);
  padding-bottom: 1.5mm;
  margin-bottom: 3mm;
  flex-shrink: 0;
}

.sheet-head-kicker {
  font-family: var(--font-mono);
  font-size: 7.2pt;
  letter-spacing: 0.08em;
  color: var(--mute);
  text-transform: uppercase;
  font-weight: 500;
}

.sheet-head-page {
  font-family: var(--font-mono);
  font-size: 7.5pt;
  font-weight: 500;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 1px 7px;
  border-radius: 999px;
}

.sheet-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.sheet-foot {
  height: 5.5mm;
  margin-top: 2.5mm;
  border-top: 1px solid var(--hair);
  padding-top: 1.5mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 7pt;
  color: var(--mute);
  flex-shrink: 0;
}

.sheet-foot a {
  color: var(--indigo);
  font-family: var(--font-mono);
  font-size: 7pt;
  font-weight: 500;
}

/* ==========================================================================
   PAGE 1: EDITORIAL COVER
   ========================================================================== */
.sheet-cover {
  padding: 11mm 12mm 9mm;
}

.cover-masthead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1.5px solid var(--indigo);
  padding-bottom: 3mm;
  margin-bottom: 5mm;
}

.cover-brand {
  font-family: var(--font-mono);
  font-size: 7.8pt;
  letter-spacing: 0.12em;
  font-weight: 500;
  color: var(--indigo);
  text-transform: uppercase;
}

.cover-edition-pill {
  font-family: var(--font-mono);
  font-size: 7.5pt;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  border: 1px solid rgba(179, 71, 34, 0.25);
  padding: 2px 9px;
  border-radius: 999px;
  font-weight: 500;
}

.cover-hero-text {
  margin-bottom: 4.5mm;
}

.cover-date-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2.5mm;
}

.cover-date-pill {
  font-family: var(--font-mono);
  font-size: 8.5pt;
  font-weight: 500;
  background: var(--indigo);
  color: #FFFFFF;
  padding: 2.5px 10px;
  border-radius: 999px;
}

.cover-eyebrow {
  font-size: 8.2pt;
  font-weight: 600;
  color: var(--mute);
  letter-spacing: 0.04em;
}

.cover-title {
  font-family: var(--font-serif);
  font-size: 27pt;
  line-height: 1.16;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.015em;
  margin-bottom: 2.2mm;
}

.cover-title .accent-word {
  color: var(--persimmon);
}

.cover-subtitle {
  font-size: 9.8pt;
  color: var(--ink2);
  font-weight: 500;
  line-height: 1.45;
}

/* 4-Photo Editorial Collage */
.cover-collage {
  display: grid;
  grid-template-columns: 1.45fr 1fr;
  grid-template-rows: 1fr 1fr 1fr;
  gap: 3mm;
  height: 114mm;
  margin-bottom: 4.5mm;
}

.collage-tile {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--hair);
  background: var(--surface);
}

.collage-tile.main-tile {
  grid-row: 1 / 4;
}

.collage-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.collage-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 14px 10px 7px;
  background: linear-gradient(to top, rgba(17, 22, 26, 0.80) 0%, rgba(17, 22, 26, 0.35) 55%, rgba(17, 22, 26, 0) 100%);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}

.collage-caption-title {
  font-size: 8.4pt;
  font-weight: 700;
  letter-spacing: 0.01em;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.collage-caption-day {
  font-family: var(--font-mono);
  font-size: 7pt;
  background: rgba(255, 255, 255, 0.22);
  padding: 1px 6px;
  border-radius: 999px;
  flex-shrink: 0;
}

/* KPI Strip */
.cover-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 3mm;
  margin-bottom: 4mm;
}

.cover-kpi-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 9px;
  padding: 2.8mm 3.2mm;
  display: flex;
  flex-direction: column;
}

.cover-kpi-num {
  font-family: var(--font-serif);
  font-size: 15.5pt;
  font-weight: 700;
  color: var(--indigo);
  line-height: 1.1;
}

.cover-kpi-label {
  font-size: 7.6pt;
  color: var(--mute);
  font-weight: 600;
  margin-top: 1px;
}

/* 5-Day Theme Preview Ribbon */
.cover-themes-box {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 10px;
  padding: 3.2mm 4mm;
  margin-bottom: 4mm;
}

.cover-themes-heading {
  font-family: var(--font-mono);
  font-size: 7.2pt;
  letter-spacing: 0.08em;
  color: var(--persimmon-text);
  font-weight: 600;
  margin-bottom: 2mm;
}

.cover-themes-list {
  display: flex;
  flex-direction: column;
  gap: 1.5mm;
}

.cover-theme-row {
  display: flex;
  align-items: baseline;
  gap: 7px;
  font-size: 8.1pt;
  line-height: 1.35;
}

.cover-theme-day {
  font-family: var(--font-mono);
  font-size: 7.2pt;
  font-weight: 600;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 1px 6px;
  border-radius: 4px;
  flex-shrink: 0;
}

.cover-theme-name {
  font-weight: 700;
  color: var(--ink);
  flex-shrink: 0;
}

.cover-theme-desc {
  color: var(--mute);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Cover Footer Split */
.cover-footer-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 3mm;
  margin-top: auto;
}

.cover-stay-card {
  background: var(--surface-soft);
  border: 1px solid var(--hair);
  border-radius: 10px;
  padding: 3.2mm 3.8mm;
}

.cover-stay-title {
  font-size: 8.4pt;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 1.2mm;
  display: flex;
  align-items: center;
  gap: 5px;
}

.cover-stay-desc {
  font-size: 7.5pt;
  color: var(--ink2);
  line-height: 1.42;
}

.cover-cta-card {
  background: var(--indigo);
  color: #FFFFFF;
  border-radius: 10px;
  padding: 3.2mm 4mm;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.cover-cta-top {
  font-size: 8.5pt;
  font-weight: 700;
  line-height: 1.35;
  display: flex;
  align-items: center;
  gap: 5px;
}

.cover-cta-sub {
  font-size: 7.3pt;
  color: rgba(255, 255, 255, 0.84);
  margin-top: 1mm;
}

.cover-cta-link {
  display: inline-block;
  margin-top: 2mm;
  font-family: var(--font-mono);
  font-size: 7.5pt;
  font-weight: 500;
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.34);
  padding: 2.5px 9px;
  border-radius: 6px;
}

/* ==========================================================================
   SHARED SECTION HEADERS
   ========================================================================== */
.sec-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2.4mm;
}

.sec-title {
  font-family: var(--font-serif);
  font-size: 13pt;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.2;
}

.sec-title-sub {
  font-size: 7.8pt;
  color: var(--mute);
  font-weight: 500;
}

/* ==========================================================================
   PAGE 2: 5-DAY MASTER MATRIX & MAPCODE CHEAT SHEET
   ========================================================================== */
.matrix-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.4mm;
  margin-bottom: 3.5mm;
}

.matrix-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 2.4mm 2.8mm;
  display: flex;
  flex-direction: column;
}

.matrix-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--surface-soft);
  padding-bottom: 1.4mm;
  margin-bottom: 1.5mm;
}

.matrix-day-pill {
  font-family: var(--font-mono);
  font-size: 7.2pt;
  font-weight: 600;
  color: #FFFFFF;
  background: var(--indigo);
  padding: 1px 6px;
  border-radius: 4px;
}

.matrix-day-date {
  font-family: var(--font-mono);
  font-size: 7pt;
  color: var(--mute);
}

.matrix-day-title {
  font-size: 7.6pt;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.25;
  margin-bottom: 1.5mm;
}

.matrix-stop-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.05mm;
}

.matrix-stop-row {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 7.15pt;
  line-height: 1.26;
}

.matrix-time {
  font-family: var(--font-mono);
  font-size: 6.8pt;
  color: var(--indigo);
  font-weight: 500;
  flex-shrink: 0;
}

.matrix-name {
  color: var(--ink2);
  font-weight: 500;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.matrix-dur {
  font-family: var(--font-mono);
  font-size: 6.4pt;
  color: var(--mute);
  flex-shrink: 0;
}

.matrix-ab-tag {
  font-family: var(--font-mono);
  font-size: 6.1pt;
  font-weight: 600;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 0 3px;
  border-radius: 3px;
  flex-shrink: 0;
}

.matrix-lock-pill {
  font-family: var(--font-mono);
  font-size: 6pt;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 0 3.5px;
  border-radius: 3px;
  flex-shrink: 0;
}

.matrix-card-flight {
  background: linear-gradient(155deg, #FFFFFF 0%, #EEF2F5 100%);
  border-color: rgba(30, 58, 95, 0.25);
}

.flight-pill-title {
  font-family: var(--font-mono);
  font-size: 7.2pt;
  font-weight: 600;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 1px 6px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.flight-block {
  font-size: 7.15pt;
  color: var(--ink2);
  line-height: 1.38;
  margin-bottom: 1.4mm;
}

.flight-code {
  font-family: var(--font-mono);
  font-weight: 600;
  color: var(--indigo);
}

/* MapCode Cheat Sheet Table */
.mc-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.5mm;
}

.mc-table-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 2mm 2.5mm;
}

.mc-row {
  display: grid;
  grid-template-columns: 28px 1fr 82px 34px;
  align-items: center;
  gap: 5px;
  padding: 1.15mm 0;
  border-bottom: 1px solid #EEF2F4;
  font-size: 7.2pt;
}

.mc-row:last-child {
  border-bottom: none;
}

.mc-day {
  font-family: var(--font-mono);
  font-size: 6.4pt;
  font-weight: 600;
  color: var(--indigo);
  background: var(--indigo-soft);
  text-align: center;
  padding: 1px 3px;
  border-radius: 3px;
}

.mc-name {
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mc-code {
  font-family: var(--font-mono);
  font-size: 6.7pt;
  font-weight: 500;
  color: var(--ink2);
  background: var(--surface-soft);
  padding: 1px 4px;
  border-radius: 4px;
  text-align: center;
  white-space: nowrap;
}

.mc-link {
  font-family: var(--font-mono);
  font-size: 6.5pt;
  color: var(--persimmon-text);
  font-weight: 600;
  text-align: right;
}

.mc-lock-banner {
  margin-top: 2mm;
  background: var(--surface-soft);
  border: 1px dashed rgba(30, 58, 95, 0.35);
  border-radius: 7px;
  padding: 1.8mm 3mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 7.4pt;
  color: var(--ink2);
}

.mc-lock-banner a {
  font-family: var(--font-mono);
  font-size: 7pt;
  font-weight: 600;
  color: var(--indigo);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

/* ==========================================================================
   PAGES 3-7: DAY-BY-DAY EDITORIAL SPREADS
   ========================================================================== */
.day-banner {
  background: var(--indigo);
  color: #FFFFFF;
  border-radius: 10px;
  padding: 2.6mm 3.8mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 2.3mm;
  flex-shrink: 0;
}

.day-banner-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.day-num-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 8px;
  padding: 1.5mm 3mm;
  min-width: 50px;
  flex-shrink: 0;
}

.day-num-label {
  font-family: var(--font-mono);
  font-size: 6.4pt;
  letter-spacing: 0.1em;
  opacity: 0.85;
}

.day-num-val {
  font-family: var(--font-serif);
  font-size: 16.5pt;
  font-weight: 700;
  line-height: 1;
}

.day-banner-meta {
  min-width: 0;
}

.day-date-line {
  font-family: var(--font-mono);
  font-size: 7.2pt;
  color: rgba(255, 255, 255, 0.82);
  margin-bottom: 1px;
}

.day-banner-title {
  font-family: var(--font-serif);
  font-size: 11.2pt;
  font-weight: 700;
  line-height: 1.2;
  color: #FFFFFF;
}

.day-banner-tagline {
  font-size: 7.35pt;
  color: rgba(255, 255, 255, 0.85);
  margin-top: 1px;
}

.day-banner-stats {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
  flex-shrink: 0;
}

.day-stat-pill {
  font-family: var(--font-mono);
  font-size: 6.9pt;
  font-weight: 500;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.24);
  padding: 1.5px 7px;
  border-radius: 999px;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.day-timeline {
  display: flex;
  flex-direction: column;
}

.stop-anchor-bar {
  background: var(--surface-soft);
  border: 1px solid var(--hair);
  border-radius: 7px;
  padding: 1.35mm 2.5mm;
  display: flex;
  align-items: center;
  gap: 7px;
}

.stop-anchor-thumb {
  width: 34px;
  height: 23px;
  border-radius: 4px;
  object-fit: cover;
  flex-shrink: 0;
  border: 1px solid var(--hair);
}

.stop-anchor-time {
  font-family: var(--font-mono);
  font-size: 7.5pt;
  font-weight: 600;
  color: var(--indigo);
  flex-shrink: 0;
}

.stop-anchor-dur {
  font-family: var(--font-mono);
  font-size: 6.6pt;
  color: var(--mute);
  background: var(--surface);
  border: 1px solid var(--hair);
  padding: 0.5px 5px;
  border-radius: 4px;
  flex-shrink: 0;
}

.stop-anchor-title {
  font-size: 7.8pt;
  font-weight: 700;
  color: var(--ink);
  flex-shrink: 0;
}

.stop-anchor-note {
  font-size: 7pt;
  color: var(--mute);
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stop-anchor-lock {
  font-family: var(--font-mono);
  font-size: 6.5pt;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 1px 6px;
  border-radius: 999px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.stop-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 9px;
  padding: 2.2mm 2.7mm;
  display: flex;
  gap: 2.8mm;
  align-items: stretch;
}

.stop-card-thumb-wrap {
  width: 30mm;
  height: 21mm;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--hair);
  flex-shrink: 0;
  align-self: center;
}

.stop-card-thumb-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.stop-card-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stop-card-top {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
  margin-bottom: 0.9mm;
}

.stop-time {
  font-family: var(--font-mono);
  font-size: 8.1pt;
  font-weight: 600;
  color: #FFFFFF;
  background: var(--indigo);
  padding: 0.8px 6px;
  border-radius: 4px;
}

.stop-dur {
  font-family: var(--font-mono);
  font-size: 6.8pt;
  font-weight: 500;
  color: var(--ink2);
  background: var(--surface-soft);
  padding: 0.8px 5px;
  border-radius: 4px;
}

.stop-cat {
  font-size: 6.7pt;
  font-weight: 600;
  padding: 0.8px 5.5px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.cat-food { background: var(--persimmon-soft); color: var(--persimmon-text); }
.cat-shopping { background: var(--indigo-soft); color: var(--indigo); }
.cat-attraction { background: var(--sage-soft); color: var(--sage); }
.cat-transport { background: #E9EFF2; color: var(--ink2); }
.cat-hotel { background: #EFECE6; color: #684D24; }

.stop-alt-badge {
  font-size: 6.6pt;
  font-weight: 700;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  border: 1px solid rgba(179, 71, 34, 0.3);
  padding: 0.5px 5.5px;
  border-radius: 999px;
}

.stop-titles {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 0.8mm;
  flex-wrap: wrap;
}

.stop-name-zh {
  font-size: 8.9pt;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.22;
}

.stop-name-ja {
  font-size: 7pt;
  color: var(--mute);
  font-weight: 500;
}

.stop-desc {
  font-size: 7.4pt;
  color: var(--ink2);
  line-height: 1.35;
  margin-bottom: 0.85mm;
}

.stop-tips {
  font-size: 7.05pt;
  color: var(--persimmon-text);
  background: rgba(179, 71, 34, 0.055);
  border-left: 2.5px solid var(--persimmon);
  padding: 0.65mm 2mm;
  border-radius: 0 4px 4px 0;
  line-height: 1.31;
  margin-bottom: 0.9mm;
}

.stop-harmony {
  font-size: 6.9pt;
  color: var(--sage);
  background: rgba(27, 94, 58, 0.06);
  border-left: 2.5px solid var(--sage);
  padding: 0.55mm 2mm;
  border-radius: 0 4px 4px 0;
  line-height: 1.29;
  margin-bottom: 0.9mm;
}

.stop-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  border-top: 1px solid #EEF2F4;
  padding-top: 0.85mm;
}

.stop-foot-left {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.stop-mapcode {
  font-family: var(--font-mono);
  font-size: 6.7pt;
  font-weight: 600;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 1px 5px;
  border-radius: 4px;
  white-space: nowrap;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

.stop-addr {
  font-size: 6.8pt;
  color: var(--mute);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.stop-gmap-link {
  font-family: var(--font-mono);
  font-size: 6.6pt;
  font-weight: 600;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 1px 6px;
  border-radius: 4px;
  white-space: nowrap;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
}

/* Transit Connector */
.transit-leg {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 4.3mm;
  position: relative;
}

.transit-leg::before {
  content: "";
  position: absolute;
  left: 16mm;
  right: 16mm;
  top: 50%;
  border-top: 1px dashed #C7D1D7;
}

.transit-pill {
  position: relative;
  z-index: 1;
  background: var(--paper);
  border: 1px solid var(--hair);
  border-radius: 999px;
  padding: 0.2mm 2.6mm;
  font-family: var(--font-mono);
  font-size: 6.5pt;
  color: var(--mute);
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* Density adjustments per day */
.day-stops-6 .stop-card { padding: 2.15mm 2.8mm; }
.day-stops-6 .stop-card-thumb-wrap { width: 30.5mm; height: 21mm; }
.day-stops-6 .stop-harmony { padding: 0.45mm 1.8mm; margin-bottom: 0.65mm; font-size: 6.75pt; }
.day-stops-6 .stop-tips { padding: 0.5mm 1.8mm; margin-bottom: 0.65mm; }
.day-stops-6 .transit-leg { height: 4.4mm; }

.day-stops-7 .day-banner { padding: 2.3mm 3.4mm; margin-bottom: 1.8mm; }
.day-stops-7 .stop-card { padding: 1.55mm 2.5mm; }
.day-stops-7 .stop-card-thumb-wrap { width: 27mm; height: 18mm; }
.day-stops-7 .stop-desc { font-size: 7.2pt; line-height: 1.28; margin-bottom: 0.55mm; }
.day-stops-7 .stop-tips { font-size: 6.8pt; padding: 0.42mm 1.6mm; margin-bottom: 0.5mm; line-height: 1.25; }
.day-stops-7 .transit-leg { height: 3.3mm; }

.day-stops-8 .day-banner { padding: 1.9mm 3mm; margin-bottom: 1.4mm; }
.day-stops-8 .stop-card { padding: 1.3mm 2.15mm; }
.day-stops-8 .stop-card-thumb-wrap { width: 24mm; height: 15.5mm; }
.day-stops-8 .stop-desc { font-size: 6.8pt; line-height: 1.22; margin-bottom: 0.4mm; }
.day-stops-8 .stop-tips { font-size: 6.45pt; padding: 0.32mm 1.45mm; margin-bottom: 0.38mm; line-height: 1.2; }
.day-stops-8 .transit-leg { height: 2.6mm; }

.day-stops-9 .day-banner { padding: 1.4mm 2.6mm; margin-bottom: 1mm; }
.day-stops-9 .day-num-val { font-size: 13pt; }
.day-stops-9 .day-banner-title { font-size: 9.5pt; }
.day-stops-9 .day-banner-tagline { font-size: 6.5pt; }
.day-stops-9 .stop-anchor-bar { padding: 0.65mm 1.8mm; }
.day-stops-9 .stop-anchor-thumb { width: 24px; height: 16px; }
.day-stops-9 .stop-card { padding: 0.9mm 1.85mm; gap: 1.8mm; }
.day-stops-9 .stop-card-thumb-wrap { width: 20mm; height: 13.2mm; }
.day-stops-9 .stop-card-top { margin-bottom: 0.3mm; }
.day-stops-9 .stop-time { font-size: 7pt; padding: 0.4px 4.5px; }
.day-stops-9 .stop-titles { margin-bottom: 0.25mm; }
.day-stops-9 .stop-name-zh { font-size: 7.75pt; }
.day-stops-9 .stop-name-ja { font-size: 6.1pt; }
.day-stops-9 .stop-desc { font-size: 6.4pt; line-height: 1.17; margin-bottom: 0.3mm; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.day-stops-9 .stop-tips { font-size: 6.1pt; padding: 0.22mm 1.3mm; margin-bottom: 0.3mm; line-height: 1.15; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
.day-stops-9 .stop-card-foot { padding-top: 0.3mm; font-size: 6pt; }
.day-stops-9 .transit-leg { height: 2.15mm; }
.day-stops-9 .day2-parking-box { margin-top: 1mm; padding: 1.1mm 1.8mm; }
.day-stops-9 .day2-parking-head { margin-bottom: 0.8mm; }
.day-stops-9 .day2-event-route-strip { padding: 0.85mm 1.6mm; margin-bottom: 0.9mm; font-size: 5.85pt; line-height: 1.22; }
.day-stops-9 .day2-park-card { padding: 1mm 1.4mm; gap: 0.3mm; }
.day-stops-9 .day2-park-name { font-size: 6.7pt; }
.day-stops-9 .day2-park-stats { font-size: 5.75pt; }
.day-stops-9 .day2-park-why { font-size: 5.65pt; line-height: 1.18; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

.ab-choice-box {
  border: 1.2px dashed var(--persimmon);
  background: rgba(179, 71, 34, 0.035);
  border-radius: 9px;
  padding: 1.3mm 1.8mm 1.5mm;
}

.ab-choice-head {
  font-size: 6.8pt;
  font-weight: 700;
  color: var(--persimmon-text);
  margin-bottom: 1mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.ab-divider {
  text-align: center;
  font-family: var(--font-mono);
  font-size: 6.4pt;
  font-weight: 600;
  color: var(--persimmon-text);
  padding: 0.65mm 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.day5-summary-callout {
  margin-top: 2.5mm;
  background: var(--surface);
  border: 1px solid var(--hair);
  border-left: 3.5px solid var(--indigo);
  border-radius: 8px;
  padding: 2mm 3mm;
  font-size: 7.25pt;
  color: var(--ink2);
  line-height: 1.34;
}

.day2-parking-box {
  margin-top: 1.5mm;
  background: var(--surface);
  border: 1px solid var(--hair);
  border-left: 3.5px solid var(--indigo);
  border-radius: 8px;
  padding: 1.4mm 2.2mm;
}

.day2-parking-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 1.4mm;
}

.day2-parking-title {
  font-size: 7.8pt;
  font-weight: 800;
  color: var(--indigo);
}

.day2-parking-source {
  font-size: 6.1pt;
  color: var(--mute);
}

.day2-parking-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.8mm;
}

.day2-park-card {
  background: var(--surface-soft);
  border: 1px solid var(--hair);
  border-radius: 6px;
  padding: 1.35mm 1.7mm;
  display: flex;
  flex-direction: column;
  gap: 0.45mm;
}

.day2-park-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3px;
}

.day2-park-rank {
  font-size: 5.9pt;
  font-weight: 800;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 0.4px 4px;
  border-radius: 999px;
}

.day2-park-mc {
  font-family: var(--font-mono);
  font-size: 5.8pt;
  font-weight: 700;
  color: var(--ink);
}

.day2-park-name {
  font-size: 7.1pt;
  font-weight: 800;
  color: var(--ink);
  line-height: 1.18;
}

.day2-park-stats {
  font-size: 6pt;
  font-weight: 700;
  color: var(--persimmon-text);
}

.day2-park-why {
  font-size: 5.95pt;
  color: var(--ink2);
  line-height: 1.24;
}

.day2-event-route-strip {
  background: #fff7ed;
  border: 1px solid rgba(234, 88, 12, 0.28);
  border-left: 3px solid #ea580c;
  border-radius: 6px;
  padding: 1.2mm 2mm;
  margin-bottom: 1.4mm;
  font-size: 6.1pt;
  line-height: 1.3;
  color: var(--ink);
}

.day2-event-route-strip strong {
  color: #9a3412;
}

.day-event-callout {
  margin-top: 1.6mm;
  background: #fff7ed;
  border: 1px solid rgba(234, 88, 12, 0.28);
  border-left: 3.2px solid #ea580c;
  border-radius: 7px;
  padding: 1.35mm 2.3mm;
  font-size: 6.35pt;
  color: var(--ink);
  line-height: 1.28;
}

.day-event-callout strong {
  color: #9a3412;
}

.events-summary-table-box {
  margin-top: 1.8mm;
  background: var(--surface);
  border: 1px solid var(--hair);
  border-left: 3.5px solid #ea580c;
  border-radius: 8px;
  padding: 1.25mm 2mm;
}

.events-summary-title {
  font-size: 7.4pt;
  font-weight: 800;
  color: #9a3412;
  margin-bottom: 0.9mm;
}

.events-summary-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 5.95pt;
  line-height: 1.22;
}

.events-summary-table th,
.events-summary-table td {
  padding: 0.65mm 1.05mm;
  border-bottom: 1px solid #EEF2F4;
  text-align: left;
  vertical-align: top;
}

.events-summary-table th {
  font-weight: 800;
  color: var(--indigo);
  background: var(--surface-soft);
}

.events-summary-table tr:last-child td {
  border-bottom: none;
}

/* ==========================================================================
   PAGE 8: GOURMET BUCKET LIST & CROSS-GENERATION RULES
   ========================================================================== */
.food-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1.8mm;
  margin-bottom: 2.2mm;
}

.food-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 1.55mm 2.1mm;
  display: flex;
  gap: 2.1mm;
  align-items: center;
  min-width: 0;
  overflow: hidden;
}

.food-card-wide {
  grid-column: 1 / 3;
}

.food-thumb {
  width: 21mm;
  height: 14.5mm;
  border-radius: 5px;
  object-fit: cover;
  border: 1px solid var(--hair);
  flex-shrink: 0;
}

.food-card-wide .food-thumb {
  width: 26mm;
  height: 13mm;
}

.food-info {
  flex: 1;
  min-width: 0;
}

.food-meta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 0.8mm;
}

.food-name {
  font-size: 8.6pt;
  font-weight: 700;
  color: var(--ink);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.food-day-badge {
  font-family: var(--font-mono);
  font-size: 6.5pt;
  font-weight: 600;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 1px 6px;
  border-radius: 4px;
  flex-shrink: 0;
}

.food-desc {
  font-size: 6.95pt;
  color: var(--ink2);
  line-height: 1.26;
  margin-bottom: 0.6mm;
}

.food-mc {
  font-family: var(--font-mono);
  font-size: 6.2pt;
  color: var(--indigo);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rules-list {
  display: flex;
  flex-direction: column;
  gap: 1.45mm;
}

.rule-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 1.5mm 2.5mm;
  display: flex;
  gap: 2.4mm;
  align-items: flex-start;
}

.rule-num {
  font-family: var(--font-serif);
  font-size: 14pt;
  font-weight: 700;
  color: var(--sage);
  background: var(--sage-soft);
  border-radius: 7px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
}

.rule-title {
  font-size: 8.5pt;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 0.8mm;
}

.rule-desc {
  font-size: 7.45pt;
  color: var(--ink2);
  line-height: 1.38;
}

/* ==========================================================================
   PAGE 9: WEATHER, DRIVING RULES, PACKING CHECKLIST & COLOPHON
   ========================================================================== */
.prep-top-grid {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 3mm;
  margin-bottom: 3.5mm;
}

.prep-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 9px;
  padding: 2.8mm 3.2mm;
}

.prep-card-head {
  font-size: 8.6pt;
  font-weight: 700;
  color: var(--ink);
  display: flex;
  align-items: center;
  gap: 5px;
}

.weather-temp-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 1.5mm 0 1.8mm;
}

.weather-temp {
  font-family: var(--font-serif);
  font-size: 18pt;
  font-weight: 700;
  color: var(--indigo);
  line-height: 1;
}

.weather-season {
  font-size: 7.4pt;
  font-weight: 600;
  color: var(--sage);
  background: var(--sage-soft);
  padding: 1.5px 7px;
  border-radius: 999px;
}

.weather-clothing {
  font-size: 7.45pt;
  color: var(--ink2);
  line-height: 1.38;
  margin-bottom: 2mm;
}

.weather-bullets {
  padding-left: 14px;
  font-size: 7.2pt;
  color: var(--mute);
  line-height: 1.36;
}

.weather-bullets li + li {
  margin-top: 1.2mm;
}

.driving-alert {
  background: var(--persimmon-soft);
  border: 1px solid rgba(179, 71, 34, 0.25);
  border-radius: 7px;
  padding: 1.6mm 2.3mm;
  font-size: 7.3pt;
  font-weight: 600;
  color: var(--persimmon-text);
  line-height: 1.34;
  margin: 1.5mm 0 2mm;
}

.driving-rules-list {
  display: flex;
  flex-direction: column;
  gap: 1.2mm;
}

.driving-rule-item {
  font-size: 7.2pt;
  color: var(--ink2);
  line-height: 1.34;
}

.driving-rule-item strong {
  color: var(--indigo);
}

.packing-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.6mm;
  margin-bottom: 3.5mm;
}

.packing-cat-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 9px;
  padding: 2.5mm 3mm;
}

.packing-cat-head {
  font-size: 8.3pt;
  font-weight: 700;
  color: var(--indigo);
  border-bottom: 1px solid var(--surface-soft);
  padding-bottom: 1.3mm;
  margin-bottom: 1.6mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.packing-cat-title {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.packing-cat-count {
  font-family: var(--font-mono);
  font-size: 6.8pt;
  color: var(--mute);
  font-weight: 500;
}

.packing-items {
  display: flex;
  flex-direction: column;
  gap: 1.35mm;
}

.packing-item {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  font-size: 7.25pt;
  color: var(--ink2);
  line-height: 1.32;
}

.packing-box {
  width: 9px;
  height: 9px;
  border: 1.3px solid var(--indigo);
  border-radius: 2px;
  flex-shrink: 0;
  margin-top: 2px;
  background: #FFFFFF;
}

.packing-essential {
  font-size: 6.1pt;
  font-weight: 700;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 0 4px;
  border-radius: 3px;
  flex-shrink: 0;
  margin-top: 1px;
}

.back-colophon {
  margin-top: auto;
  background: var(--indigo);
  color: #FFFFFF;
  border-radius: 10px;
  padding: 3.3mm 4.2mm;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.colophon-title {
  font-family: var(--font-serif);
  font-size: 11pt;
  font-weight: 700;
  margin-bottom: 1mm;
  display: flex;
  align-items: center;
  gap: 6px;
}

.colophon-desc {
  font-size: 7.4pt;
  color: rgba(255, 255, 255, 0.86);
  line-height: 1.4;
}

.colophon-btn {
  background: #FFFFFF;
  color: var(--indigo);
  font-family: var(--font-mono);
  font-size: 7.5pt;
  font-weight: 600;
  padding: 2.5mm 3.5mm;
  border-radius: 7px;
  white-space: nowrap;
  flex-shrink: 0;
}

/* ==========================================================================
   PAGES 8-9: OKINAWA SHOPPING WISHLIST & SPOT MAPPING (24 ITEMS)
   ========================================================================== */
.stop-shop-tag {
  font-size: 6.45pt;
  font-weight: 700;
  color: var(--indigo);
  background: var(--indigo-soft);
  border: 1px solid rgba(30, 58, 95, 0.22);
  padding: 0.5px 5px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  gap: 2.5px;
}

.shop-matrix-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2mm;
  margin-bottom: 2.6mm;
}

.shop-matrix-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 1.5mm 2.2mm;
}

.shop-matrix-row {
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 5px;
  padding: 0.95mm 0;
  border-bottom: 1px solid #EEF2F4;
  align-items: baseline;
}

.shop-matrix-row:last-child {
  border-bottom: none;
}

.shop-matrix-day {
  font-family: var(--font-mono);
  font-size: 6.4pt;
  font-weight: 600;
  color: #FFFFFF;
  background: var(--indigo);
  text-align: center;
  padding: 0.8px 3px;
  border-radius: 3px;
}

.shop-matrix-place {
  font-size: 6.8pt;
  line-height: 1.28;
  color: var(--ink2);
  min-width: 0;
}

.shop-matrix-place strong {
  color: var(--ink);
}

.shop-cards-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2mm;
}

.shop-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 1.65mm 2mm;
  display: flex;
  gap: 2.1mm;
  align-items: stretch;
  min-width: 0;
  overflow: hidden;
}

.shop-card-thumb {
  width: 17.5mm;
  height: 24.5mm;
  border-radius: 5px;
  object-fit: cover;
  border: 1px solid var(--hair);
  flex-shrink: 0;
  align-self: center;
  background: var(--surface-soft);
}

.shop-card-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.shop-card-head {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  margin-bottom: 0.6mm;
}

.shop-check-box {
  width: 8.5px;
  height: 8.5px;
  border: 1.2px solid var(--indigo);
  border-radius: 2px;
  flex-shrink: 0;
  margin-top: 2px;
  background: #FFFFFF;
}

.shop-card-title {
  font-size: 7.75pt;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.22;
  flex: 1;
  min-width: 0;
}

.shop-card-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  margin-bottom: 0.6mm;
}

.shop-card-cat {
  font-size: 6pt;
  font-weight: 700;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 0.5px 4.5px;
  border-radius: 999px;
}

.shop-card-price {
  font-family: var(--font-mono);
  font-size: 6pt;
  color: var(--mute);
  font-weight: 500;
}

.shop-card-desc {
  font-size: 6.55pt;
  color: var(--ink2);
  line-height: 1.27;
  margin-bottom: 0.65mm;
}

.shop-card-spot {
  font-size: 6.35pt;
  font-weight: 600;
  color: var(--indigo);
  background: var(--indigo-soft);
  padding: 0.65mm 1.4mm;
  border-radius: 4px;
  line-height: 1.22;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.shop-card-note {
  font-size: 6.1pt;
  color: var(--persimmon-text);
  margin-top: 0.5mm;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Dense variant for Page 9 (8 rows = 16 items) */
.shop-cards-grid.is-p9 {
  gap: 1.25mm 2mm;
}

.shop-cards-grid.is-p9 .shop-card {
  padding: 1.05mm 1.7mm;
  gap: 1.65mm;
}

.shop-cards-grid.is-p9 .shop-card-thumb {
  width: 14mm;
  height: 18.6mm;
}

.shop-cards-grid.is-p9 .shop-card-head {
  margin-bottom: 0.3mm;
}

.shop-cards-grid.is-p9 .shop-card-title {
  font-size: 7.2pt;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.shop-cards-grid.is-p9 .shop-card-meta {
  margin-bottom: 0.3mm;
}

.shop-cards-grid.is-p9 .shop-card-desc {
  font-size: 6.05pt;
  line-height: 1.18;
  margin-bottom: 0.3mm;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.shop-cards-grid.is-p9 .shop-card-spot {
  font-size: 6.1pt;
  padding: 0.45mm 1.2mm;
}

.shop-cards-grid.is-p9 .shop-card-note {
  font-size: 5.9pt;
  margin-top: 0.3mm;
}

.shop-tax-callout {
  margin-top: auto;
  background: var(--surface-soft);
  border: 1px solid var(--hair);
  border-left: 3.5px solid var(--persimmon);
  border-radius: 8px;
  padding: 1.45mm 2.6mm;
  font-size: 6.75pt;
  color: var(--ink2);
  line-height: 1.34;
}

/* Page 12: Tax-Free Apps & Naha Exit Guide */
.tax-reform-banner {
  background: linear-gradient(135deg, rgba(30, 58, 95, 0.08), rgba(179, 71, 34, 0.07));
  border: 1px solid var(--hair);
  border-left: 4px solid var(--persimmon);
  border-radius: 9px;
  padding: 2.3mm 3mm;
  margin-bottom: 2.4mm;
}

.tax-reform-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 1.1mm;
}

.tax-reform-title {
  font-size: 8.8pt;
  font-weight: 800;
  color: var(--indigo);
}

.tax-reform-tag {
  font-size: 6.6pt;
  font-weight: 800;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 1.5px 7px;
  border-radius: 999px;
}

.tax-reform-threshold {
  font-size: 7.2pt;
  font-weight: 700;
  color: var(--sage);
  margin-bottom: 1.1mm;
}

.tax-reform-cols {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.4mm;
  font-size: 6.8pt;
  color: var(--ink2);
  line-height: 1.34;
}

.tax-reform-cols ul {
  padding-left: 12px;
  margin: 0;
}

.tax-reform-cols li + li {
  margin-top: 0.7mm;
}

.tax-apps-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 2.1mm;
  margin-bottom: 2.4mm;
}

.tax-app-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 2mm 2.5mm;
  display: flex;
  flex-direction: column;
  gap: 0.8mm;
}

.tax-app-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 5px;
}

.tax-app-name {
  font-size: 8.1pt;
  font-weight: 800;
  color: var(--indigo);
  line-height: 1.2;
}

.tax-app-fee {
  font-size: 6.5pt;
  font-weight: 800;
  color: var(--sage);
  background: var(--sage-soft);
  padding: 1px 6px;
  border-radius: 6px;
  flex-shrink: 0;
  max-width: 58%;
  text-align: right;
  line-height: 1.25;
}

.tax-app-meta {
  font-size: 6.65pt;
  color: var(--ink2);
  line-height: 1.32;
}

.tax-app-tip {
  font-size: 6.45pt;
  font-weight: 600;
  color: var(--persimmon-text);
  background: var(--surface-soft);
  padding: 0.9mm 1.6mm;
  border-radius: 5px;
  line-height: 1.3;
}

.tax-steps-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.9mm;
  margin-bottom: 2.4mm;
}

.tax-step-box {
  background: var(--surface-soft);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 1.8mm 2mm;
}

.tax-step-num {
  font-size: 6.3pt;
  font-weight: 800;
  color: var(--persimmon-text);
  letter-spacing: 0.04em;
}

.tax-step-title {
  font-size: 7.45pt;
  font-weight: 800;
  color: var(--indigo);
  margin: 0.5mm 0 0.7mm;
}

.tax-step-desc {
  font-size: 6.45pt;
  color: var(--ink2);
  line-height: 1.32;
}

.tax-special-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.9mm;
  margin-bottom: 2.3mm;
}

.tax-special-card {
  background: var(--surface);
  border: 1px solid var(--hair);
  border-radius: 8px;
  padding: 1.8mm 2.2mm;
}

.tax-special-title {
  font-size: 7.35pt;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 0.5mm;
}

.tax-special-status {
  display: inline-block;
  font-size: 6.2pt;
  font-weight: 800;
  color: var(--persimmon-text);
  background: var(--persimmon-soft);
  padding: 1px 6px;
  border-radius: 999px;
  margin-bottom: 0.8mm;
}

.tax-special-desc {
  font-size: 6.45pt;
  color: var(--ink2);
  line-height: 1.32;
}
"""


def build_cover_page(data):
    meta = data["TRIP_METADATA"]
    stats = meta["stats"]
    days = data["DAY_SUMMARIES"]

    themes_html = "\n".join(
        f"""<div class="cover-theme-row">
          <span class="cover-theme-day">DAY 0{d['day']}</span>
          <span class="cover-theme-name">{h(d['date'][5:])} {h(d['dayOfWeek'])}</span>
          <span class="cover-theme-desc">{h(d['title'])}</span>
        </div>"""
        for d in days
    )

    return f"""
<section class="sheet sheet-cover">
  <div class="sheet-top-bar"></div>
  <div class="cover-masthead">
    <div class="cover-brand">OKINAWA WINTER ROAD TRIP · 2026 EDITION</div>
    <div class="cover-edition-pill">5 DAYS · 4 NIGHTS · 分享閱讀版</div>
  </div>

  <div class="cover-hero-text">
    <div class="cover-date-row">
      <span class="cover-date-pill">{h(meta['dateRange'])}</span>
      <span class="cover-eyebrow">跨世代自駕慢活手冊 · 去趣最新路線同步</span>
    </div>
    <h1 class="cover-title">2026/12 沖繩 <span class="accent-word">冬日自駕行程手冊</span></h1>
    <p class="cover-subtitle">北谷美國村 × 新都心 DFS 與漁民食堂 × PARCO CITY 5H × 週二晴天魚市場・國際通 NAKAMA・瀨長島</p>
  </div>

  <div class="cover-collage">
    <div class="collage-tile main-tile">
      <img src="{h(render_image_path('images/spots/spot-naminoue-shrine.jpg'))}" alt="波上宮">
      <div class="collage-caption">
        <span class="collage-caption-title">{svg_icon('temple', 11)} 波上宮・琉球八社懸崖海景神社</span>
        <span class="collage-caption-day">DAY 03</span>
      </div>
    </div>
    <div class="collage-tile">
      <img src="{h(render_image_path('images/spots/spot-american-village.jpg'))}" alt="北谷美濱美國村">
      <div class="collage-caption">
        <span class="collage-caption-title">{svg_icon('pin', 10)} 北谷美濱 美國村</span>
        <span class="collage-caption-day">DAY 01</span>
      </div>
    </div>
    <div class="collage-tile">
      <img src="{h(render_image_path('images/spots/spot-senagajima.jpg'))}" alt="瀨長島 Umikaji Terrace">
      <div class="collage-caption">
        <span class="collage-caption-title">{svg_icon('sun', 10)} 瀨長島・沖繩小希臘</span>
        <span class="collage-caption-day">DAY 03</span>
      </div>
    </div>
    <div class="collage-tile">
      <img src="{h(render_image_path('images/spots/spot-parco-city.jpg'))}" alt="PARCO CITY">
      <div class="collage-caption">
        <span class="collage-caption-title">{svg_icon('shop', 10)} 浦添西海岸 PARCO CITY</span>
        <span class="collage-caption-day">DAY 04</span>
      </div>
    </div>
  </div>

  <div class="cover-kpi-grid">
    <div class="cover-kpi-card">
      <div class="cover-kpi-num">{stats.get('totalScheduleEvents', 36)} 處</div>
      <div class="cover-kpi-label">官方行程節點總覽</div>
    </div>
    <div class="cover-kpi-card">
      <div class="cover-kpi-num">{stats.get('totalShopping', 10)} 大</div>
      <div class="cover-kpi-label">特色商場與超市採購</div>
    </div>
    <div class="cover-kpi-card">
      <div class="cover-kpi-num">{stats.get('totalFood', 7)} 處</div>
      <div class="cover-kpi-label">海味燒肉與老饕名店</div>
    </div>
    <div class="cover-kpi-card">
      <div class="cover-kpi-num">16–22°C</div>
      <div class="cover-kpi-label">12 月冬日乾爽海風</div>
    </div>
  </div>

  <div class="cover-themes-box">
    <div class="cover-themes-heading">FIVE-DAY ITINERARY OVERVIEW · 五日路線精華預覽</div>
    <div class="cover-themes-list">
      {themes_html}
    </div>
  </div>

  <div class="cover-footer-grid">
    <div class="cover-stay-card">
      <div class="cover-stay-title">{svg_icon('home', 11)} 下榻基地：Ocean Tree（海之樹 · 沖繩南部糸滿）</div>
      <div class="cover-stay-desc">
        四晚連住不換飯店、免天天打包！臨近糸滿魚市場與南城主要幹道，長輩休整最輕鬆。<br>
        <strong>[隱私保護]</strong> 本 PDF 為公開分享手冊，完整門牌地址、經緯度與車機 MapCode 已加密隱藏；同行親友請至線上網站輸入密碼解鎖。
      </div>
    </div>
    <div class="cover-cta-card">
      <div>
        <div class="cover-cta-top">{svg_icon('globe', 11)} 線上互動行程網站（手機即開即導航）</div>
        <div class="cover-cta-sub">內建多航班時刻連動、SVG 路線圖、26 項沖繩買買圖鑑（P.08–09）、退稅 App 攻略＆收據試算器（P.12）與旅費換算。</div>
      </div>
      <div>
        <a class="cover-cta-link" href="{SITE_URL}">xuanlii.github.io/okinawa-2026 ↗</a>
      </div>
    </div>
  </div>
</section>
"""


def build_overview_page(data):
    days = data["DAY_SUMMARIES"]
    items = data["SCHEDULE_ITEMS"]
    flights = data["OKINAWA_FLIGHTS"]
    default_id = data["DEFAULT_OKINAWA_FLIGHT_ID"]
    default_flight = next((f for f in flights if f["id"] == default_id), flights[0])
    alt_flights = [f for f in flights if f["id"] != default_id][:2]

    day_cards_html = []
    for d in days:
        day_items = [it for it in items if it["day"] == d["day"]]
        rows = []
        for it in day_items:
            ab = ""
            if it.get("alternativeRole") == "planA":
                ab = '<span class="matrix-ab-tag">案A</span>'
            elif it.get("alternativeRole") == "planB":
                ab = '<span class="matrix-ab-tag">案B</span>'
            lock_tag = ""
            short = clean_short_title(it["nameZh"])
            if it["spotId"] == "spot-ocean-tree":
                lock_tag = f'<span class="matrix-lock-pill">{svg_icon("lock", 7)}</span>'
                if it["id"] == "d1-4":
                    short = "Ocean Tree 入住"
                elif d["day"] == 5 and it["id"] == "d5-1":
                    short = "Ocean Tree 退房"
                else:
                    short = "Ocean Tree"
            rows.append(
                f"""<li class="matrix-stop-row">
                  <span class="matrix-time">{h(it['time'])}</span>
                  {ab}
                  <span class="matrix-name">{h(short)}</span>
                  {lock_tag}
                  <span class="matrix-dur">{h(fmt_duration_short(it['durationMinutes']))}</span>
                </li>"""
            )
        day_cards_html.append(
            f"""<div class="matrix-card">
              <div class="matrix-card-head">
                <span class="matrix-day-pill">DAY 0{d['day']}</span>
                <span class="matrix-day-date">{h(d['date'][5:])} {h(d['dayOfWeek'])} · {len(day_items)}站</span>
              </div>
              <div class="matrix-day-title">{h(d['title'])}</div>
              <ul class="matrix-stop-list">{''.join(rows)}</ul>
            </div>"""
        )

    alt_lines = "".join(
        f"<div class='flight-block'><span class='flight-code'>{h(f['outbound']['flightNo'])}/{h(f['inbound']['flightNo'])}</span> {h(f['airline'])}：去 {h(f['outbound']['depTime'])}→{h(f['outbound']['arrTime'])} / 回 {h(f['inbound']['depTime'])}→{h(f['inbound']['arrTime'])}</div>"
        for f in alt_flights
    )

    flight_card_html = f"""
    <div class="matrix-card matrix-card-flight">
      <div class="matrix-card-head">
        <span class="flight-pill-title">{svg_icon('plane', 9)} 參考航班與取還車</span>
        <span class="matrix-day-date">TPE ⇄ OKA</span>
      </div>
      <div class="flight-block">
        <strong>預設推薦：</strong><span class="flight-code">{h(default_flight['airline'])} {h(default_flight['outbound']['flightNo'])}/{h(default_flight['inbound']['flightNo'])}</span><br>
        去程 {h(default_flight['outbound']['depTime'])} 桃園 → {h(default_flight['outbound']['arrTime'])} 那霸<br>
        回程 {h(default_flight['inbound']['depTime'])} 那霸 → {h(default_flight['inbound']['arrTime'])} 桃園
      </div>
      {alt_lines}
      <div class="flight-block" style="margin-bottom:0; padding-top:1.2mm; border-top:1px dashed #C7D1D7;">
        <strong>{svg_icon('car', 9)} 租車基地：</strong>Toyota 那霸機場店<br>
        <span class="flight-code">MapCode 33 064 577*55</span>（11:00 取車 / Day5 15:27 還車）
      </div>
    </div>
    """

    seen_spots = set()
    public_spots = []
    for it in items:
        sid = it["spotId"]
        if sid == "spot-ocean-tree" or sid in seen_spots:
            continue
        seen_spots.add(sid)
        public_spots.append(it)

    mid = math.ceil(len(public_spots) / 2)
    cols = [public_spots[:mid], public_spots[mid:]]

    col_tables = []
    for col in cols:
        mc_rows = []
        for it in col:
            mc_rows.append(
                f"""<div class="mc-row">
                  <span class="mc-day">D{it['day']}</span>
                  <span class="mc-name">{h(clean_short_title(it['nameZh']))}</span>
                  <span class="mc-code">{h(it['mapCode'])}</span>
                  <a class="mc-link" href="{h(gmap_search_url(it))}">Maps↗</a>
                </div>"""
            )
        col_tables.append(f'<div class="mc-table-card">{"".join(mc_rows)}</div>')

    return f"""
<section class="sheet">
  <div class="sheet-top-bar"></div>
  <div class="sheet-head">
    <span class="sheet-head-kicker">OKINAWA 2026 · AT-A-GLANCE &amp; MAPCODE INDEX</span>
    <span class="sheet-head-page">02 / 12</span>
  </div>

  <div class="sheet-body">
    <div class="sec-title-row">
      <h2 class="sec-title">五日行程一頁速覽（36 處官方節點）</h2>
      <span class="sec-title-sub">長輩與同行親友快速掌握每日起訖時間與主軸</span>
    </div>

    <div class="matrix-grid">
      {''.join(day_cards_html)}
      {flight_card_html}
    </div>

    <div class="sec-title-row" style="margin-top:0.5mm;">
      <h2 class="sec-title">車用導航 MapCode 速查卡（{len(public_spots)} 處公開節點）</h2>
      <span class="sec-title-sub">點擊右側 Maps↗ 可直接於手機 / 平板開啟 Google 地圖</span>
    </div>

    <div class="mc-grid">
      {''.join(col_tables)}
    </div>

    <div class="mc-lock-banner">
      <span>{svg_icon('home', 10)} <strong>Ocean Tree（海之樹下榻民宿 · 沖縄県糸満市）</strong>：基於分享隱私保護，門牌與民宿 MapCode 已鎖定，請至網站解鎖後一鍵複製。</span>
      <a href="{SITE_URL}">{svg_icon('lock', 9)} 網站密碼解鎖 ↗</a>
    </div>
  </div>

  <div class="sheet-foot">
    <span>2026/12 沖繩 5 天 4 夜自駕行程手冊</span>
    <a href="{SITE_URL}">互動地圖與即時導航版：{SITE_URL} ↗</a>
  </div>
</section>
"""


def build_stop_html(item, is_dense=False, is_roomy=False, shop_counts=None):
    is_hotel = item["spotId"] == "spot-ocean-tree"
    is_checkin = item["id"] == "d1-4"

    if is_hotel and not is_checkin:
        short_desc = "上午自海之樹出發" if item["time"] == "08:00" else strip_emojis(item["desc"])
        if len(short_desc) > 48:
            short_desc = short_desc[:46] + "…"
        return f"""
        <div class="stop-anchor-bar">
          <img class="stop-anchor-thumb" src="{h(render_image_path(item['image']))}" alt="{h(item['nameZh'])}">
          <span class="stop-anchor-time">{h(item['time'])}</span>
          <span class="stop-anchor-dur">{h(fmt_duration_short(item['durationMinutes']))}</span>
          <span class="stop-anchor-title">{h(item['nameZh'])}</span>
          <span class="stop-anchor-note">{h(short_desc)}</span>
          <a class="stop-anchor-lock" href="{SITE_URL}">{svg_icon('lock', 8)} 地址請至網站解鎖</a>
        </div>
        """

    alt_badge_html = ""
    if item.get("alternativeBadge"):
        alt_badge_html = f'<span class="stop-alt-badge">{h(item["alternativeBadge"])}</span>'

    shop_tag_html = ""
    if shop_counts and shop_counts.get(item["spotId"], 0) > 0:
        cnt = shop_counts[item["spotId"]]
        shop_tag_html = f'<span class="stop-shop-tag">{svg_icon("shop", 7)} 必買 {cnt} 項 · P.08–09</span>'

    addr_text = strip_emojis(item["address"])
    if is_hotel:
        addr_text = "沖縄県糸満市（完整地址與停車位置請至網站解鎖）"

    mc_html = (
        f'{svg_icon("lock", 8)} 網站解鎖'
        if is_hotel
        else f"MC {h(item['mapCode'])}"
    )
    nav_label = (
        f'{svg_icon("lock", 8)} 網站解鎖 ↗'
        if is_hotel
        else "Google Maps ↗"
    )

    desc_text = strip_emojis(item["desc"])
    tip_text = strip_emojis(item.get("tips", ""))
    if is_dense:
        if len(desc_text) > 74:
            desc_text = desc_text[:72].rstrip("，、 ") + "…"
        if len(tip_text) > 58:
            tip_text = tip_text[:56].rstrip("，、 ") + "…"

    harmony_html = ""
    if is_roomy and item.get("generation", {}).get("harmony", {}).get("advice"):
        adv = strip_emojis(item["generation"]["harmony"]["advice"])
        if len(adv) > 76:
            adv = adv[:74].rstrip("，、 ") + "…"
        harmony_html = f'<div class="stop-harmony"><strong>世代共融：</strong>{h(adv)}</div>'

    tips_html = f'<div class="stop-tips"><strong>貼心提醒：</strong>{h(tip_text)}</div>' if tip_text else ""

    return f"""
    <article class="stop-card">
      <div class="stop-card-thumb-wrap">
        <img src="{h(render_image_path(item['image']))}" alt="{h(item['nameZh'])}">
      </div>
      <div class="stop-card-main">
        <div>
          <div class="stop-card-top">
            <span class="stop-time">{h(item['time'])}</span>
            <span class="stop-dur">停留 {h(fmt_duration_short(item['durationMinutes']))}</span>
            <span class="stop-cat {category_badge_class(item['category'])}">{svg_icon(category_icon_name(item['category']), 8)} {h(item['categoryLabel'])}</span>
            {shop_tag_html}
            {alt_badge_html}
          </div>
          <div class="stop-titles">
            <h3 class="stop-name-zh">{h(item['nameZh'])}</h3>
            <span class="stop-name-ja">{h(item['nameJa'])}</span>
          </div>
          <p class="stop-desc">{h(desc_text)}</p>
          {tips_html}
          {harmony_html}
        </div>
        <div class="stop-card-foot">
          <div class="stop-foot-left">
            <span class="stop-mapcode">{mc_html}</span>
            <span class="stop-addr">{h(addr_text)}</span>
          </div>
          <a class="stop-gmap-link" href="{h(gmap_search_url(item))}">{nav_label}</a>
        </div>
      </div>
    </article>
    """


def build_transit_html(leg):
    suffix = "（糸滿區概算）" if leg["touchesHotel"] else ""
    if leg["isWalk"]:
        ico = svg_icon("walk", 9)
        text = f"步行約 {leg['durationMins']} 分 · 約 {leg['meters']} m"
    else:
        ico = svg_icon("car", 9)
        text = f"車程約 {leg['durationMins']} 分 · {leg['distanceKm']} km{suffix}"
    return f'<div class="transit-leg"><span class="transit-pill">{ico} {h(text)}</span></div>'


def build_day_page(data, day_summary, page_num):
    day_num = day_summary["day"]
    day_items = [it for it in data["SCHEDULE_ITEMS"] if it["day"] == day_num]
    stop_count = len(day_items)
    is_dense = stop_count >= 9
    is_roomy = stop_count <= 6
    shop_counts = {
        g["spotId"]: len(g.get("primaryItemIds", []))
        for g in data.get("SHOPPING_SPOT_GUIDES", [])
        if g.get("primaryItemIds")
    }

    total_drive_km = 0.0
    total_drive_mins = 0
    legs = {}
    for i in range(1, len(day_items)):
        prev_it, cur_it = day_items[i - 1], day_items[i]
        if (
            prev_it.get("alternativeGroupId")
            and prev_it.get("alternativeGroupId") == cur_it.get("alternativeGroupId")
        ):
            legs[i] = None
            continue
        t = calculate_transit(prev_it, cur_it)
        legs[i] = t
        if not t["isWalk"]:
            total_drive_km += t["distanceKm"]
            total_drive_mins += t["durationMins"]

    timeline_parts = []
    i = 0
    while i < len(day_items):
        cur = day_items[i]
        if (
            cur.get("alternativeGroupId")
            and i + 1 < len(day_items)
            and day_items[i + 1].get("alternativeGroupId") == cur.get("alternativeGroupId")
        ):
            if i > 0 and legs.get(i):
                timeline_parts.append(build_transit_html(legs[i]))
            alt_b = day_items[i + 1]
            timeline_parts.append(
                f"""
                <div class="ab-choice-box">
                  <div class="ab-choice-head">
                    <span>{svg_icon('food', 9)} {h(cur.get('alternativeGroupTitle', '晚餐雙選推薦'))}（二擇一前往）</span>
                    <span>依當晚體力與候位情況彈性決定</span>
                  </div>
                  {build_stop_html(cur, is_dense=is_dense, is_roomy=is_roomy, shop_counts=shop_counts)}
                  <div class="ab-divider">{svg_icon('scale', 9)} 方案 A（商場室內好停車） ╱ 或 ╱ 方案 B（預約制極品阿古豬）</div>
                  {build_stop_html(alt_b, is_dense=is_dense, is_roomy=is_roomy, shop_counts=shop_counts)}
                </div>
                """
            )
            i += 2
            continue

        if i > 0 and legs.get(i):
            timeline_parts.append(build_transit_html(legs[i]))
        timeline_parts.append(build_stop_html(cur, is_dense=is_dense, is_roomy=is_roomy, shop_counts=shop_counts))
        i += 1

    extra_day1 = ""
    if day_num == 1:
        extra_day1 = """
        <div class="day-event-callout">
          <strong>12/12（六）當地活動與避塞提醒：</strong>北谷美國村 17:00 冬季點燈＆ 20:00 冬日煙火，17:00 後國道 58 號進場車潮多，請最晚 <strong>15:30–16:00 準時離場南下好市多</strong>即可完美避開；另糸滿「美々ビーチ和平祈念燈節（18:00–22:00）」距 Ocean Tree 僅 5 分鐘車程，18:56 回宿避開正門口後四晚皆可就近賞燈！
        </div>
        """

    extra_day2 = ""
    if day_num == 2:
        extra_day2 = """
        <div class="day-event-callout">
          <strong>12/13（週日）方案 B 全室內避雨＆避塞路線：</strong>JMA 預報週日降雨 80%（15.6mm）＋同日「那霸基地航空祭」（國道 331 易大塞）＋「國際通 12–18 時封街」。已全面切換至新都心全室內（DFS 2F 帶鎖育嬰室 → Main Place かつ乃屋＆Cosme Kitchen → Sports Depo）；去回程皆走內陸<strong>「縣道 7 號 → 國道 329／330 號」</strong>避開 331，晚上照常吃<strong>週二公休的糸滿漁民食堂</strong>！
        </div>
        """

    extra_day3 = ""
    if day_num == 3:
        extra_day3 = """
        <div class="day-event-callout">
          <strong>12/14（週一）雨天低人潮商場＆訂位提醒：</strong>今日同樣降雨 80%，已安排「敘敘苑＋PARCO CITY 5 小時全室內」（週一商場人最少）！<strong>注意：原 12/15 敘敘苑訂位請確認改為 12/14（一）11:15</strong>；若上午首里下雨或「令和首里城正殿」新開幕車潮塞車，可略過達磨寺直往 7-11 與 PARCO。17:30–19:00 避開國道 58 號左側「公車專用道」（罰 ¥6,000），豚かつ小やじ平日 L.O. 19:00。
        </div>
        """

    extra_day4 = ""
    if day_num == 4 and data.get("KOKUSAI_PARKING_GUIDE"):
        pkg = data["KOKUSAI_PARKING_GUIDE"]
        p_cards = []
        for opt in pkg.get("options", [])[:3]:
            p_cards.append(
                f"""
                <div class="day2-park-card">
                  <div class="day2-park-top">
                    <span class="day2-park-rank">#{h(opt['no'])} · {h(opt['rankBadge'].split('・')[0])}</span>
                    <span class="day2-park-mc">MC {h(opt['mapCode'])}</span>
                  </div>
                  <div class="day2-park-name">{h(opt['nameZh'])}</div>
                  <div class="day2-park-stats">車位 {h(opt['spaces'])} 格 · {h(opt['sunday4hCost'])} · {h(opt['walkHint'])}</div>
                  <div class="day2-park-why">{h(opt['whyBest'])}</div>
                </div>
                """
            )
        extra_day4 = f"""
        <div class="day2-parking-box">
          <div class="day2-parking-head">
            <span class="day2-parking-title">{svg_icon('car', 9)} {h(pkg.get('title', 'Day 4 週二國際通 ＆ NAKAMA 停車 TOP 3'))}</span>
            <span class="day2-parking-source">參考：{h(pkg.get('sourceName', 'kokoni-okinawa.com/parking'))}</span>
          </div>
          <div class="day2-event-route-strip">
            <div><strong>0.0mm 晴朗週二無封街：</strong>今天沒有步行者天國封街與航空祭！停 #01 縣民廣場或 #06 縣廳前，<strong>步行 1–3 分鐘即達已預約 13:00「島しゃぶしゃぶ NAKAMA」（8位：大人7、小孩1 · L.O. 14:00）</strong>＆對面 Ryubo 百貨 7F/8F 完整育嬰室。</div>
            <div><strong>避尖峰順行去瀨長島：</strong>建議 16:10 結束牧志市場散步出發，16:15 走「那霸海空隧道」南下瀨長島（趕在 17:30 市區公車專用道管制前出城），16:35 剛好迎接無雲夕陽與 MaxValu 採買！</div>
          </div>
          <div class="day2-parking-grid">{''.join(p_cards)}</div>
        </div>
        """

    extra_day5 = ""
    if day_num == 5:
        extra_day5 = f"""
        <div class="day5-summary-callout">
          <strong>{svg_icon('fuel', 10)} 還車前加滿油與 12/16 演唱會錯峰提醒：</strong>當天 17:30 宜野灣「葉加瀬太郎 30 週年音樂會」造成宜野灣 58 號バイパス大塞，但與本團<strong>全日在南區（豐崎 → 小祿 → 機場）並於 15:27 還車</strong>方向與時段完全錯開零影響！唯 15:00 後小祿～赤嶺還車車流較多，請<strong>最晚 15:05 離通堂去加滿 Regular（紅槍）油箱並留收據</strong>，準時搭接駁車報到！
        </div>
        """

    return f"""
<section class="sheet">
  <div class="sheet-top-bar"></div>
  <div class="sheet-head">
    <span class="sheet-head-kicker">DAY 0{day_num} · {h(day_summary['date'])} {h(day_summary['dayOfWeek'])} · DETAILED ROADMAP</span>
    <span class="sheet-head-page">{page_num:02d} / 12</span>
  </div>

  <div class="sheet-body day-stops-{stop_count}">
    <div class="day-banner">
      <div class="day-banner-left">
        <div class="day-num-box">
          <span class="day-num-label">DAY</span>
          <span class="day-num-val">0{day_num}</span>
        </div>
        <div class="day-banner-meta">
          <div class="day-date-line">{h(day_summary['date'])} · {h(day_summary['dayOfWeek'])}</div>
          <h2 class="day-banner-title">{h(day_summary['title'])}</h2>
          <p class="day-banner-tagline">{h(day_summary['tagline'])}</p>
        </div>
      </div>
      <div class="day-banner-stats">
        <span class="day-stat-pill">{svg_icon('pin', 9)} 共 {stop_count} 處節點</span>
        <span class="day-stat-pill">{svg_icon('car', 9)} 預估行車 {total_drive_km:.1f} km · {h(fmt_total_mins(total_drive_mins))}</span>
      </div>
    </div>

    <div class="day-timeline">
      {''.join(timeline_parts)}
      {extra_day1}
      {extra_day2}
      {extra_day3}
      {extra_day4}
      {extra_day5}
    </div>
  </div>

  <div class="sheet-foot">
    <span>Day {day_num} · {h(day_summary['date'])} {h(day_summary['dayOfWeek'])}</span>
    <a href="{SITE_URL}">即時路況地圖與密碼解鎖：{SITE_URL} ↗</a>
  </div>
</section>
"""


def render_shop_card_pdf(item, dense=False):
    desc = strip_emojis(item["highlight"])
    max_len = 50 if dense else 60
    if len(desc) > max_len:
        desc = desc[: max_len - 2].rstrip("，、。 ") + "…"

    note_html = ""
    if item.get("luggageNote"):
        note = strip_emojis(item["luggageNote"])
        note_html = f'<div class="shop-card-note">提醒：{h(note)}</div>'

    return f"""
    <article class="shop-card">
      <img class="shop-card-thumb" src="{h(render_image_path(item['image']))}" alt="{h(item['name'])}">
      <div class="shop-card-main">
        <div>
          <div class="shop-card-head">
            <span class="shop-check-box"></span>
            <h3 class="shop-card-title">{h(item['name'])}</h3>
          </div>
          <div class="shop-card-meta">
            <span class="shop-card-cat">{h(item['categoryLabel'])}</span>
            <span class="shop-card-price">{h(item['priceHint'])}</span>
          </div>
          <p class="shop-card-desc">{h(desc)}</p>
        </div>
        <div>
          <div class="shop-card-spot">{svg_icon('pin', 7)} {h(item['primaryStoreHint'])}</div>
          {note_html}
        </div>
      </div>
    </article>
    """


def build_shopping_guide_page_1(data):
    items = data.get("SHOPPING_WISHLIST_DATA", [])[:10]
    matrix_rows_left = [
        ("D2 12:05", "那霸 Main Place", "1F 有全沖繩唯一 Cosme Kitchen（提前逛 SNIDEL）、超市與藥妝補齊"),
        ("D2 14:05", "Sports Depo 天久店", "露營區找「堀西白松露金瓶／沖繩香檬版」；同商場天久樂市有 UNIQLO"),
        ("D3 10:30", "7-11 首里城下町店", "買鮮奶茶＋掃貨 7-11 限定「砂糖樹夾心餅乾・楓糖布蕾（3入）」"),
        ("D3 12:20", "PARCO CITY (5小時)", "2F Fruit GATHERING 買 SNIDEL；Loft/藥妝買 Biodance、CEZANNE/CANMAKE；UNIQLO"),
    ]
    matrix_rows_right = [
        ("D4 11:35", "那霸國際通＆牧志", "塩屋雪鹽、邊銀辣椒油、南風堂蝦餅、札幌藥妝 8VC／Nature Conc 足跟滾珠／津村藥湯"),
        ("D4 18:05", "MaxValu 豐見城店", "24H 超市掃 6 款神級調味料、AGF 抹茶、明治濃抹茶、Ginbis 雙重巧克力蘆筍餅"),
        ("D5 10–11", "道之驛豐崎 / AEON", "豐崎補香檬鹽／辣油（旁 3 分鐘 iias 有札幌藥妝）；AEON B1 補貨湊免稅"),
        ("沿途 / D5", "全家超商 / 那霸機場", "沿途全家買 Famimaru 7種海鮮仙貝；機場入關前補禮盒，液體記得託運"),
    ]

    def fmt_rows(rows):
        return "".join(
            f'<div class="shop-matrix-row"><span class="shop-matrix-day">{h(d)}</span><div class="shop-matrix-place"><strong>{h(p)}：</strong>{h(txt)}</div></div>'
            for d, p, txt in rows
        )

    cards_html = "".join(render_shop_card_pdf(it, dense=False) for it in items)

    return f"""
<section class="sheet">
  <div class="sheet-top-bar"></div>
  <div class="sheet-head">
    <span class="sheet-head-kicker">OKINAWA SHOPPING GUIDE · PART 1 / STOP MATRIX &amp; SOUVENIRS (01–10)</span>
    <span class="sheet-head-page">08 / 12</span>
  </div>

  <div class="sheet-body">
    <div class="sec-title-row">
      <h2 class="sec-title">沖繩買買攻略（上）：分站採買地圖 × 伴手禮＆調味料</h2>
      <span class="sec-title-sub">先看「哪一站買什麼」，再依圖鑑對照櫃位掃貨</span>
    </div>

    <div class="shop-matrix-grid">
      <div class="shop-matrix-card">{fmt_rows(matrix_rows_left)}</div>
      <div class="shop-matrix-card">{fmt_rows(matrix_rows_right)}</div>
    </div>

    <div class="sec-title-row" style="margin-bottom:1.8mm;">
      <h2 class="sec-title" style="font-size:11pt;">沖繩伴手禮 &amp; 露營廚房調味料圖鑑（01–10 項）</h2>
      <span class="sec-title-sub">小方格可直接勾選已買紀錄</span>
    </div>

    <div class="shop-cards-grid">
      {cards_html}
    </div>
  </div>

  <div class="sheet-foot">
    <span>2026/12 沖繩買買購物攻略（上）· 共 26 項實圖對照</span>
    <a href="{SITE_URL}#shopping-guide-section">手機點大圖給店員看：{SITE_URL} ↗</a>
  </div>
</section>
"""


def build_shopping_guide_page_2(data):
    items = data.get("SHOPPING_WISHLIST_DATA", [])[10:]
    cards_html = "".join(render_shop_card_pdf(it, dense=True) for it in items)

    return f"""
<section class="sheet">
  <div class="sheet-top-bar"></div>
  <div class="sheet-head">
    <span class="sheet-head-kicker">OKINAWA SHOPPING GUIDE · PART 2 / SNACKS, BEAUTY &amp; DRUGSTORE (11–26)</span>
    <span class="sheet-head-page">09 / 12</span>
  </div>

  <div class="sheet-body">
    <div class="sec-title-row" style="margin-bottom:1.6mm;">
      <h2 class="sec-title" style="font-size:12pt;">沖繩買買攻略（下）：零食、美妝與藥妝服飾（16項）</h2>
      <span class="sec-title-sub">11–26 項實拍攻略，美妝與札幌藥妝限定櫃位已標示</span>
    </div>

    <div class="shop-cards-grid is-p9">
      {cards_html}
    </div>

    <div class="shop-tax-callout">
      <strong>{svg_icon('card', 9)} 採購退稅與託運行李貼心備忘：</strong>
      ① 藥妝／服飾／一般伴手禮同一家店當日單筆未稅滿 <strong>¥5,000</strong> 即可辦免稅（需帶護照正本）；
      ② <strong>超過 100ml 液體／醬料（邊銀辣椒油、津村藥湯入浴液、桃屋蒜醬、美乃滋）與玻璃香料罐</strong>務必於還車後放入託運行李，切勿手提過安檢；
      ③ <strong>SNIDEL BEAUTY</strong> 在 PARCO CITY 2F「Fruit GATHERING」＆ Main Place 1F「Cosme Kitchen」；<strong>8VC 維他命 C</strong> 請找國際通「札幌藥妝」。
    </div>
  </div>

  <div class="sheet-foot">
    <span>2026/12 沖繩買買購物攻略（下）· 共 26 項實圖對照</span>
    <a href="{SITE_URL}#shopping-guide-section">線上互動勾選紀錄：{SITE_URL} ↗</a>
  </div>
</section>
"""


def build_gourmet_and_harmony_page(data):
    foods = data["TRAVEL_TIPS"]["foodBucketList"]
    items = data["SCHEDULE_ITEMS"]
    rules = data["CROSS_GEN_GUIDELINES"]["rules"]

    food_map = {
        "島しゃぶしゃぶ NAKAMA 阿古豬涮涮鍋": ("spot-shabu-nakama", "Day 4 · 13:00 已預約 (8位)"),
        "現剖生魚片與焗烤龍蝦": ("spot-itoman-fish", "Day 4 · 09:06"),
        "敘敘苑海景午間燒肉": ("spot-jojoen", "Day 3 · 11:15 (改週一)"),
        "奶油香煎時令鮮魚": ("spot-itoman-gyomin", "Day 2 · 17:15"),
        "沖繩阿古豬炸豬排雙吃": ("spot-tonkatsu-koyaji", "Day 2 午 / Day 3 晚"),
        "琉球新麵 通堂": ("spot-tondo-ramen", "Day 5 · 14:23"),
        "南城好市多限定熟食": ("spot-costco-nanjo", "Day 1 · 17:19"),
        "沖繩麵 EIBUN（自由替換選單）": ("spot-eibun-soba", "景點庫備選 · 至20:00"),
    }
    spot_by_id = {it["id"]: it for it in data.get("SPOTS_CATALOG", [])}
    for it in items:
        spot_by_id[it["spotId"]] = it

    food_cards_html = []
    for idx, food in enumerate(foods):
        sid, day_tag = food_map.get(food["name"], ("spot-eibun-soba", "必吃推薦"))
        spot = spot_by_id.get(sid, {})
        img = render_image_path(spot.get("image", "images/spots/spot-eibun-soba.jpg"))
        mc = spot.get("mapCode", "")
        wide_cls = " food-card-wide" if idx == len(foods) - 1 and len(foods) % 2 == 1 else ""
        food_cards_html.append(
            f"""<div class="food-card{wide_cls}">
              <img class="food-thumb" src="{h(img)}" alt="{h(food['name'])}">
              <div class="food-info">
                <div class="food-meta-row">
                  <span class="food-name">{svg_icon('food', 10)} {h(food['name'])}</span>
                  <span class="food-day-badge">{h(day_tag)}</span>
                </div>
                <p class="food-desc">{h(food['desc'])}</p>
                <div class="food-mc">MapCode {h(mc)} · {h(clean_short_title(spot.get('address', '')))}</div>
              </div>
            </div>"""
        )

    rules_html = []
    for idx, rule in enumerate(rules, 1):
        rules_html.append(
            f"""<div class="rule-card">
              <div class="rule-num">{idx:02d}</div>
              <div>
                <div class="rule-title">{h(rule['title'])}</div>
                <div class="rule-desc">{h(rule['desc'])}</div>
              </div>
            </div>"""
        )

    event_rows_html = []
    for adv in data.get("LOCAL_EVENTS_ADVISORY", []):
        ev_names = " · ".join(e["title"].split("（")[0] for e in adv.get("events", []))
        event_rows_html.append(
            f"""<tr>
              <td style="white-space:nowrap;font-weight:800;color:var(--indigo);">Day {adv['day']}<br><span style="font-weight:500;color:var(--mute);">{h(adv['dateLabel'])}</span></td>
              <td>{h(ev_names)}</td>
              <td style="white-space:nowrap;font-weight:700;">{h(adv['riskLabel'])}</td>
              <td>{h(adv['departAdvice'])}</td>
            </tr>"""
        )

    events_table_box = f"""
    <div class="events-summary-table-box">
      <div class="events-summary-title">2026/12/12–12/16 沖繩當地大型活動 × 交通壅塞 × 提早出門總表</div>
      <table class="events-summary-table">
        <thead>
          <tr><th style="width:14%;">日期</th><th style="width:31%;">當地主要活動 / 管制</th><th style="width:17%;">壅塞評估</th><th style="width:38%;">是否提早出門與避塞策略</th></tr>
        </thead>
        <tbody>{''.join(event_rows_html)}</tbody>
      </table>
    </div>
    """

    return f"""
<section class="sheet">
  <div class="sheet-top-bar"></div>
  <div class="sheet-head">
    <span class="sheet-head-kicker">GOURMET BUCKET LIST &amp; CROSS-GENERATION HARMONY GUIDE</span>
    <span class="sheet-head-page">10 / 12</span>
  </div>

  <div class="sheet-body">
    <div class="sec-title-row">
      <h2 class="sec-title">老饕必吃 8 大美食圖鑑</h2>
      <span class="sec-title-sub">兼顧長輩清甜鮮湯與年輕人炙燒厚切的人氣名店清單</span>
    </div>

    <div class="food-grid">
      {''.join(food_cards_html)}
    </div>

    <div class="sec-title-row">
      <h2 class="sec-title">40~60歲 × 25~35歲 跨世代自駕共融 5 大法則</h2>
      <span class="sec-title-sub">長輩舒心不累、年輕人盡興打卡的黃金默契</span>
    </div>

    <div class="rules-list">
      {''.join(rules_html)}
    </div>

    {events_table_box}
  </div>

  <div class="sheet-foot">
    <span>2026/12 沖繩 5 天 4 夜自駕行程手冊</span>
    <a href="{SITE_URL}">完整美食導航與旅費記帳：{SITE_URL} ↗</a>
  </div>
</section>
"""


def build_prep_and_packing_page(data):
    weather = data["TRAVEL_TIPS"]["weather"]
    driving = data["TRAVEL_TIPS"]["driving"]
    packing = data["PACKING_CHECKLIST_DATA"]

    weather_bullets = "".join(f"<li>{h(x)}</li>" for x in weather["highlights"])
    driving_rules = "".join(
        f'<div class="driving-rule-item"><strong>{idx}. {h(r["title"])}：</strong>{h(r["desc"])}</div>'
        for idx, r in enumerate(driving["rules"], 1)
    )

    cat_order = [
        ("documents", "card", "重要證件與金融"),
        ("electronics", "plug", "3C 電器與自駕"),
        ("clothing", "shirt", "衣物穿搭"),
        ("convenience", "bag", "便利好物與生活"),
    ]

    packing_cards = []
    for cat_key, cat_icon, cat_label in cat_order:
        cat_items = [p for p in packing if p["category"] == cat_key]
        rows = []
        for p in cat_items:
            ess = '<span class="packing-essential">必帶</span>' if p.get("essential") else ""
            rows.append(
                f"""<div class="packing-item">
                  <span class="packing-box"></span>
                  <span style="flex:1;">{h(p['text'])}</span>
                  {ess}
                </div>"""
            )
        packing_cards.append(
            f"""<div class="packing-cat-card">
              <div class="packing-cat-head">
                <span class="packing-cat-title">{svg_icon(cat_icon, 10)} {h(cat_label)}</span>
                <span class="packing-cat-count">{len(cat_items)} 項</span>
              </div>
              <div class="packing-items">{''.join(rows)}</div>
            </div>"""
        )

    return f"""
<section class="sheet">
  <div class="sheet-top-bar"></div>
  <div class="sheet-head">
    <span class="sheet-head-kicker">PRE-TRIP ESSENTIALS · DRIVING RULES · PACKING CHECKLIST</span>
    <span class="sheet-head-page">11 / 12</span>
  </div>

  <div class="sheet-body">
    <div class="sec-title-row">
      <h2 class="sec-title">行前氣候、日本右駕守則與行李檢核清單</h2>
      <span class="sec-title-sub">出發前一晚逐項打勾，全家從容出發</span>
    </div>

    <div class="prep-top-grid">
      <div class="prep-card">
        <div class="prep-card-head">{svg_icon('sun', 11)} 12 月沖繩冬日氣候與穿搭</div>
        <div class="weather-temp-row">
          <span class="weather-temp">{h(weather['tempRange'])}</span>
          <span class="weather-season">{h(weather['season'])}</span>
        </div>
        <p class="weather-clothing">{h(weather['clothing'])}</p>
        <ul class="weather-bullets">{weather_bullets}</ul>
      </div>

      <div class="prep-card">
        <div class="prep-card-head">{svg_icon('car', 11)} 日本右駕・左側通行重要守則</div>
        <div class="driving-alert">證件提醒：{h(driving['essentials'])}</div>
        <div class="driving-rules-list">{driving_rules}</div>
      </div>
    </div>

    <div class="sec-title-row" style="margin-bottom:2mm;">
      <h2 class="sec-title" style="font-size:11.5pt;">行前行李檢核清單（共 {len(packing)} 項 · 可列印或平板劃記）</h2>
      <span class="sec-title-sub">橘色標記為登機取車必帶項目</span>
    </div>

    <div class="packing-grid">
      {''.join(packing_cards)}
    </div>

    <div class="back-colophon">
      <div>
        <div class="colophon-title">{svg_icon('flower', 12)} 2026/12 沖繩 5 天 4 夜 · 祝旅途平安順風！</div>
        <div class="colophon-desc">
          手機瀏覽完整互動行程網站，可切換多航空公司航班時間、使用「自由規劃模式」微調停留分鐘數、開啟互動路線地圖、記帳換算台幣/日圓，並可輸入親友密碼解鎖民宿地址與去趣原連結。<br>
          ※ 公開分享版 PDF 已完整遮罩住宿門牌與機敏連結，請安心轉傳親友。
        </div>
      </div>
      <a class="colophon-btn" href="{SITE_URL}">開啟線上版行程 ↗</a>
    </div>
  </div>

  <div class="sheet-foot">
    <span>2026/12 沖繩 5 天 4 夜自駕行程手冊</span>
    <a href="{SITE_URL}">{SITE_URL}</a>
  </div>
</section>
"""


def build_taxfree_guide_page(data):
    guide = data.get("TAX_FREE_APPS_GUIDE", {})
    ref = guide.get("reformSummary", {})
    apps = guide.get("apps", [])
    specials = guide.get("specialStoreNotes", [])
    steps = guide.get("nahaAirportSteps", [])

    key_changes_li = "".join(f"<li>{h(x)}</li>" for x in ref.get("keyChanges", []))
    payment_tips_li = "".join(f"<li>{h(x)}</li>" for x in ref.get("paymentTips", []))

    app_cards_html = []
    for app in apps:
        app_cards_html.append(
            f"""
            <div class="tax-app-card">
              <div class="tax-app-top">
                <div class="tax-app-name">{h(app.get("name", ""))}</div>
                <span class="tax-app-fee">{h(app.get("feeRateText", ""))}</span>
              </div>
              <div class="tax-app-meta"><strong>適用門市：</strong>{h(app.get("tripStops", ""))}</div>
              <div class="tax-app-meta"><strong>操作方式：</strong>{h(app.get("howToUse", ""))}</div>
              <div class="tax-app-tip">實戰要訣：{h(app.get("prosTips", ""))}</div>
            </div>
            """
        )

    steps_html = []
    for st in steps:
        steps_html.append(
            f"""
            <div class="tax-step-box">
              <div class="tax-step-num">STEP {h(st.get("step", ""))}</div>
              <div class="tax-step-title">{h(st.get("title", ""))}</div>
              <div class="tax-step-desc">{h(st.get("detail", ""))}</div>
            </div>
            """
        )

    specials_html = []
    for sp in specials:
        specials_html.append(
            f"""
            <div class="tax-special-card">
              <div class="tax-special-title">{h(sp.get("store", ""))}</div>
              <span class="tax-special-status">{h(sp.get("status", ""))}</span>
              <div class="tax-special-desc">{h(sp.get("detail", ""))}</div>
            </div>
            """
        )

    tax_app_url = f"{SITE_URL}tax-refund-app.html"

    return f"""
<section class="sheet">
  <div class="sheet-head">
    <div class="sheet-head-left">
      <span class="sheet-head-kicker">TAX-FREE &amp; NAHA EXIT</span>
      <span class="sheet-head-title">2026/11 日本免稅先付後退新制・沖繩 6 大退稅 App ＆ 海關攻略</span>
    </div>
    <span class="sheet-head-page">12 / 12</span>
  </div>

  <div class="sheet-body">
    <div class="tax-reform-banner">
      <div class="tax-reform-head">
        <div class="tax-reform-title">{h(ref.get("ruleName", ""))}（{h(ref.get("effectiveDate", ""))}）</div>
        <span class="tax-reform-tag">必讀新制</span>
      </div>
      <div class="tax-reform-threshold">{h(ref.get("thresholdNote", ""))}</div>
      <div class="tax-reform-cols">
        <div>
          <strong>現場結帳＆包裝新規定：</strong>
          <ul>{key_changes_li}</ul>
        </div>
        <div>
          <strong>綁卡避坑與手續費原則：</strong>
          <ul>{payment_tips_li}</ul>
        </div>
      </div>
    </div>

    <div class="sec-title-row">
      <span class="sec-title">{svg_icon('tag', 11)} 本趟可能使用之 6 大退稅 App 與公司費用總覽</span>
      <span class="sec-title-sub">唐吉／札幌藥妝走 J-TaxRefund 省最多</span>
    </div>
    <div class="tax-apps-grid">
      {''.join(app_cards_html)}
    </div>

    <div class="sec-title-row">
      <span class="sec-title">{svg_icon('plane', 11)} Day 5 那霸機場出境退稅 4 步驟（託運行李前完成）</span>
      <span class="sec-title-sub">15:27 還車 → 15:45 抵航廈先辦判定</span>
    </div>
    <div class="tax-steps-grid">
      {''.join(steps_html)}
    </div>

    <div class="sec-title-row">
      <span class="sec-title">{svg_icon('warning', 11)} 特殊門市例外規則與避坑重點</span>
      <span class="sec-title-sub">DFS / COSTCO / 機場現金機留意事項</span>
    </div>
    <div class="tax-special-grid">
      {''.join(specials_html)}
    </div>

    <div class="back-colophon">
      <div>
        <div class="colophon-title">{svg_icon('wallet', 12)} 專屬互動工具：沖繩 2026 退稅收據管家 App（免費線上／離線使用）</div>
        <div class="colophon-desc">
          手機掃描或點擊右側按鈕開啟退稅管家 App：可拍照上傳各門市收據、分類歸檔所屬退稅公司（J-TaxRefund / Global Blue / GLOBAL TAX FREE / PIE VAT / JPrefund），並自動依 10% / 8% 稅率扣除手續費試算實領日圓與台幣總額。
        </div>
      </div>
      <a class="colophon-btn" href="{tax_app_url}">開啟退稅收據 App ↗</a>
    </div>
  </div>

  <div class="sheet-foot">
    <span>2026/12 沖繩 5 天 4 夜自駕行程手冊 · 完</span>
    <a href="{tax_app_url}">{tax_app_url}</a>
  </div>
</section>
"""


def build_brochure_html(data):
    pages = [
        build_cover_page(data),
        build_overview_page(data),
        *[build_day_page(data, d, idx + 3) for idx, d in enumerate(data["DAY_SUMMARIES"])],
        build_shopping_guide_page_1(data),
        build_shopping_guide_page_2(data),
        build_gourmet_and_harmony_page(data),
        build_prep_and_packing_page(data),
        build_taxfree_guide_page(data),
    ]

    html_doc = f"""<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <title>2026/12 沖繩 5天4夜自駕行程手冊</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Google+Sans+Code:wght@400;500;600&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>{build_css()}</style>
</head>
<body>
{''.join(pages)}
</body>
</html>
"""
    assert not EMOJI_STRIP_RE.search(html_doc), "Residual emoji glyph found in generated HTML!"
    return html_doc


class BrochureAssetHandler(http.server.SimpleHTTPRequestHandler):
    """Serve project files and transparently optimize oversized spot JPEGs in-memory for share-friendly PDF size."""

    def log_message(self, format, *args):
        pass

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        rel = parsed.path.lstrip("/")
        if (rel.startswith("images/spots/") or rel.startswith("images/shopping/")) and rel.endswith(".jpg"):
            fs_path = os.path.join(BASE_DIR, rel)
            if os.path.isfile(fs_path):
                try:
                    with Image.open(fs_path) as im:
                        im = im.convert("RGB")
                        if rel.startswith("images/shopping/"):
                            max_w = 240
                            q = 74
                        elif os.path.basename(fs_path) in {
                            "spot-naminoue-shrine.jpg",
                            "spot-american-village.jpg",
                            "spot-senagajima.jpg",
                            "spot-parco-city.jpg",
                        }:
                            max_w = 820
                            q = 76
                        else:
                            max_w = 440
                            q = 76
                        if im.width > max_w:
                            new_h = max(1, round(im.height * (max_w / im.width)))
                            im = im.resize((max_w, new_h), Image.Resampling.LANCZOS)
                        buf = io.BytesIO()
                        im.save(buf, format="JPEG", quality=q, optimize=True)
                        payload = buf.getvalue()
                        self.send_response(200)
                        self.send_header("Content-Type", "image/jpeg")
                        self.send_header("Content-Length", str(len(payload)))
                        self.end_headers()
                        self.wfile.write(payload)
                        return
                except Exception:
                    pass
        super().do_GET()


class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True


class CDPClient:
    def __init__(self, ws_url):
        parsed = urllib.parse.urlparse(ws_url)
        host = parsed.hostname
        port = parsed.port
        path = parsed.path + ("?" + parsed.query if parsed.query else "")

        self.sock = socket.create_connection((host, port), timeout=45)
        key = base64.b64encode(os.urandom(16)).decode("ascii")
        req = (
            f"GET {path} HTTP/1.1\r\n"
            f"Host: {host}:{port}\r\n"
            f"Upgrade: websocket\r\n"
            f"Connection: Upgrade\r\n"
            f"Sec-WebSocket-Key: {key}\r\n"
            f"Sec-WebSocket-Version: 13\r\n\r\n"
        )
        self.sock.sendall(req.encode("ascii"))

        buf = b""
        while b"\r\n\r\n" not in buf:
            chunk = self.sock.recv(4096)
            if not chunk:
                raise RuntimeError("WebSocket handshake failed")
            buf += chunk
        header, rest = buf.split(b"\r\n\r\n", 1)
        if b"101 " not in header.splitlines()[0]:
            raise RuntimeError(f"Unexpected WS response: {header!r}")
        self.recv_buf = bytearray(rest)
        self.msg_id = 0

    def _read_exact(self, n):
        while len(self.recv_buf) < n:
            chunk = self.sock.recv(65536)
            if not chunk:
                raise EOFError("WebSocket closed")
            self.recv_buf.extend(chunk)
        out = bytes(self.recv_buf[:n])
        del self.recv_buf[:n]
        return out

    def _send_frame(self, text):
        payload = text.encode("utf-8")
        mask = os.urandom(4)
        header = bytearray([0x81])
        length = len(payload)
        if length < 126:
            header.append(0x80 | length)
        elif length < 65536:
            header.append(0x80 | 126)
            header.extend(struct.pack("!H", length))
        else:
            header.append(0x80 | 127)
            header.extend(struct.pack("!Q", length))
        header.extend(mask)
        masked = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
        self.sock.sendall(bytes(header) + masked)

    def _recv_frame(self):
        chunks = []
        while True:
            b1, b2 = self._read_exact(2)
            fin = (b1 & 0x80) != 0
            opcode = b1 & 0x0F
            masked = (b2 & 0x80) != 0
            length = b2 & 0x7F
            if length == 126:
                length = struct.unpack("!H", self._read_exact(2))[0]
            elif length == 127:
                length = struct.unpack("!Q", self._read_exact(8))[0]
            mask = self._read_exact(4) if masked else None
            payload = self._read_exact(length)
            if mask:
                payload = bytes(b ^ mask[i % 4] for i, b in enumerate(payload))
            if opcode == 0x8:
                raise EOFError("WebSocket close frame")
            if opcode == 0x9:
                mask2 = os.urandom(4)
                self.sock.sendall(
                    bytes([0x8A, 0x80 | len(payload)])
                    + mask2
                    + bytes(b ^ mask2[i % 4] for i, b in enumerate(payload))
                )
                continue
            if opcode == 0xA:
                continue
            chunks.append(payload)
            if fin:
                break
        return b"".join(chunks).decode("utf-8")

    def call(self, method, params=None):
        self.msg_id += 1
        cid = self.msg_id
        self._send_frame(json.dumps({"id": cid, "method": method, "params": params or {}}))
        while True:
            msg = json.loads(self._recv_frame())
            if msg.get("id") == cid:
                if "error" in msg:
                    raise RuntimeError(f"CDP error on {method}: {msg['error']}")
                return msg.get("result", {})

    def eval_js(self, expr):
        res = self.call(
            "Runtime.evaluate",
            {"expression": expr, "returnByValue": True, "awaitPromise": True},
        )
        if "exceptionDetails" in res:
            raise RuntimeError(f"JS exception: {res['exceptionDetails']}")
        return res.get("result", {}).get("value")

    def close(self):
        try:
            self.sock.close()
        except Exception:
            pass


def find_free_port():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def verify_no_leaks(html_text, pdf_bytes):
    leak_patterns = [
        ("short-link domain", re.compile("chictrip-share\\.app\\.link")),
        ("exact banchi digits", re.compile(r"\b" + "19" + "43" + r"\b")),
        ("fullwidth banchi digits", re.compile("\uff11\uff19\uff14\uff13")),
        ("exact guesthouse coords", re.compile(r"26\.12" + "9732")),
        ("exact guesthouse mapcode prefix", re.compile(r"232\s*" + "455" + r"\s*127")),
    ]
    for label, pat in leak_patterns:
        if pat.search(html_text):
            raise AssertionError(f"PRIVACY LEAK IN BROCHURE HTML: {label}")

    # Scan any literal URI annotations and metadata strings in PDF streams
    uri_text = "\n".join(m.decode("latin1", errors="ignore") for m in re.findall(rb"/URI\s*\(([^)]+)\)", pdf_bytes))
    for label, pat in leak_patterns:
        if pat.search(uri_text):
            raise AssertionError(f"PRIVACY LEAK IN BROCHURE PDF URI: {label}")


def render_pdf_via_chrome(html_path, out_paths):
    import functools

    handler = functools.partial(BrochureAssetHandler, directory=BASE_DIR)
    httpd = ThreadedHTTPServer(("127.0.0.1", 0), handler)
    http_port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    debug_port = find_free_port()
    user_data_dir = tempfile.mkdtemp(prefix="chrome_brochure_")
    chrome_proc = subprocess.Popen(
        [
            CHROME_BIN,
            "--headless=new",
            f"--remote-debugging-port={debug_port}",
            f"--user-data-dir={user_data_dir}",
            "--no-first-run",
            "--no-default-browser-check",
            "--disable-gpu",
            "--window-size=1200,1600",
            "about:blank",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    cdp = None
    try:
        ws_url = None
        for _ in range(150):
            try:
                with urllib.request.urlopen(f"http://127.0.0.1:{debug_port}/json/list", timeout=1) as resp:
                    targets = json.loads(resp.read().decode("utf-8"))
                    pages = [x for x in targets if x.get("type") == "page"]
                    if pages:
                        ws_url = pages[0]["webSocketDebuggerUrl"]
                        break
            except Exception:
                time.sleep(0.1)
        if not ws_url:
            raise RuntimeError("Could not connect to Headless Chrome CDP")

        cdp = CDPClient(ws_url)
        cdp.call("Page.enable")
        cdp.call("Runtime.enable")

        rel_url = os.path.relpath(html_path, BASE_DIR).replace(os.sep, "/")
        cdp.call("Page.navigate", {"url": f"http://127.0.0.1:{http_port}/{rel_url}"})

        ready = False
        for _ in range(150):
            ready = cdp.eval_js(
                """(async () => {
                  if (document.readyState !== 'complete') return false;
                  await document.fonts.ready;
                  const imgs = Array.from(document.querySelectorAll('img'));
                  return imgs.every(img => img.complete && img.naturalWidth > 0);
                })()"""
            )
            if ready:
                break
            time.sleep(0.15)
        if not ready:
            raise RuntimeError("Timed out waiting for brochure fonts/images to finish loading")

        audit = cdp.eval_js(
            """(() => {
              const sheets = Array.from(document.querySelectorAll('.sheet'));
              const brokenImages = Array.from(document.querySelectorAll('img'))
                .filter(img => !img.complete || img.naturalWidth === 0)
                .map(img => img.getAttribute('src'));
              const report = sheets.map((sheet, idx) => {
                const body = sheet.querySelector('.sheet-body') || sheet;
                const bodyOverflowY = body.scrollHeight - body.clientHeight;
                const sheetOverflowY = sheet.scrollHeight - sheet.clientHeight;
                const sheetOverflowX = sheet.scrollWidth - sheet.clientWidth;
                let contentBottom = 0;
                const bodyRect = body.getBoundingClientRect();
                const lastChild = body.lastElementChild;
                if (lastChild) {
                  contentBottom = Math.round(lastChild.getBoundingClientRect().bottom - bodyRect.top);
                }
                return {
                  page: idx + 1,
                  sheetClientH: sheet.clientHeight,
                  sheetScrollH: sheet.scrollHeight,
                  bodyClientH: body.clientHeight,
                  bodyScrollH: body.scrollHeight,
                  contentBottom,
                  fillPct: body.clientHeight ? Math.round((contentBottom / body.clientHeight) * 100) : 100,
                  bodyOverflowY,
                  sheetOverflowY,
                  sheetOverflowX
                };
              });
              return { count: sheets.length, brokenImages, report };
            })()"""
        )

        print(f"[AUDIT] Total sheets: {audit['count']}, broken images: {len(audit['brokenImages'])}")
        if audit["brokenImages"]:
            raise RuntimeError(f"Broken brochure images: {audit['brokenImages']}")

        overflow_errors = []
        for r in audit["report"]:
            print(
                f"  Page {r['page']:02d}: body {r['bodyScrollH']}/{r['bodyClientH']}px "
                f"(contentBottom={r['contentBottom']}px, fill~{r['fillPct']}%), "
                f"overflowY={r['bodyOverflowY']}/{r['sheetOverflowY']}, overflowX={r['sheetOverflowX']}"
            )
            if r["bodyOverflowY"] > 2 or r["sheetOverflowY"] > 2 or r["sheetOverflowX"] > 2:
                overflow_errors.append(r)
        if overflow_errors:
            raise RuntimeError(f"Page overflow detected: {json.dumps(overflow_errors, ensure_ascii=False)}")

        pdf_res = cdp.call(
            "Page.printToPDF",
            {
                "landscape": False,
                "displayHeaderFooter": False,
                "printBackground": True,
                "preferCSSPageSize": True,
                "scale": 1,
                "marginTop": 0,
                "marginBottom": 0,
                "marginLeft": 0,
                "marginRight": 0,
            },
        )
        pdf_bytes = base64.b64decode(pdf_res["data"])
        if not pdf_bytes.startswith(b"%PDF-"):
            raise RuntimeError("Invalid PDF output header")

        for out in out_paths:
            os.makedirs(os.path.dirname(out), exist_ok=True)
            with open(out, "wb") as f:
                f.write(pdf_bytes)

        return pdf_bytes, audit
    finally:
        if cdp:
            cdp.close()
        chrome_proc.terminate()
        try:
            chrome_proc.wait(timeout=5)
        except Exception:
            chrome_proc.kill()
        httpd.shutdown()
        shutil.rmtree(user_data_dir, ignore_errors=True)


def get_pdf_page_count(pdf_path, pdf_bytes):
    res = subprocess.run(
        ["mdls", "-raw", "-name", "kMDItemNumberOfPages", pdf_path],
        capture_output=True,
        text=True,
    )
    if res.returncode == 0 and res.stdout.strip().isdigit():
        return int(res.stdout.strip())
    return len(re.findall(rb"/Type\s*/Page(?![a-zA-Z])", pdf_bytes))


def main():
    os.makedirs(DIST_DIR, exist_ok=True)
    data = load_trip_data()
    html_text = build_brochure_html(data)
    with open(HTML_OUT, "w", encoding="utf-8") as f:
        f.write(html_text)
    print(f"[BUILD] Wrote brochure HTML: {HTML_OUT} ({len(html_text):,} chars)")

    pdf_bytes, audit = render_pdf_via_chrome(HTML_OUT, [PDF_ROOT_OUT, PDF_DIST_OUT])
    verify_no_leaks(html_text, pdf_bytes)
    page_count = get_pdf_page_count(PDF_ROOT_OUT, pdf_bytes)
    size_mb = len(pdf_bytes) / (1024 * 1024)
    print(f"[PASS] Exported PDF ({page_count} pages, {len(pdf_bytes):,} bytes / {size_mb:.2f} MB) with ZERO privacy leaks:")
    print(f"  - {PDF_ROOT_OUT}")
    print(f"  - {PDF_DIST_OUT}")

    if page_count != 12:
        raise RuntimeError(f"Expected 12 PDF pages, got {page_count}")


if __name__ == "__main__":
    main()
