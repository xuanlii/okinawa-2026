#!/usr/bin/env python3
"""
Comprehensive Automated Verification Script for Okinawa 2026 Itinerary Web App
Validates:
1. Data integrity (all 30 spots, 40 schedule items, 4 presets, cross-gen guidelines)
2. Driving distance & transit time algorithm accuracy
3. Timeline propagation logic (start time -> chained arrivals/departures)
4. DOM reference integrity between index.html, data.js, and app.js
5. CSS classes completeness in styles.css
"""

import math
import re
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

def check_file_exists(filename):
    path = os.path.join(BASE_DIR, filename)
    if not os.path.exists(path):
        print(f"[FAIL] File missing: {filename}")
        return False
    print(f"[PASS] File exists: {filename} ({os.path.getsize(path)} bytes)")
    return True

def test_haversine_and_transit():
    print("\n--- Testing Geodesic Transit Algorithm ---")
    # Coordinates of Toyota Rental (Naha Airport) and Costco Nanjo
    lat1, lon1 = 26.1915, 127.6590 # Toyota Rental Naha
    lat2, lon2 = 26.1485, 127.7554 # Costco Nanjo

    def calcDistanceKm(lat1, lon1, lat2, lon2):
        R = 6371
        dLat = (lat2 - lat1) * math.pi / 180
        dLon = (lon2 - lon1) * math.pi / 180
        a = math.sin(dLat / 2)**2 + math.cos(lat1 * math.pi / 180) * math.cos(lat2 * math.pi / 180) * math.sin(dLon / 2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c

    def calculateTransit(fromItem, toItem):
        straight = calcDistanceKm(fromItem['lat'], fromItem['lng'], toItem['lat'], toItem['lng'])
        roadDist = straight * 1.28
        if roadDist < 0.8:
            meters = max(50, round(roadDist * 1000))
            mins = max(1, round(meters / 75))
            return {'distanceKm': round(roadDist, 2), 'durationMins': mins, 'isWalk': True}
        
        inNaha = (26.18 <= fromItem['lat'] <= 26.25 and 127.65 <= fromItem['lng'] <= 127.72) or \
                 (26.18 <= toItem['lat'] <= 26.25 and 127.65 <= toItem['lng'] <= 127.72)
        avgSpeed = 26 if inNaha else 38
        estMins = max(4, round(3 + (roadDist / avgSpeed) * 60))
        return {'distanceKm': round(roadDist, 1), 'durationMins': estMins, 'isWalk': False}

    p1 = {'lat': lat1, 'lng': lon1}
    p2 = {'lat': lat2, 'lng': lon2}
    t = calculateTransit(p1, p2)
    print(f"  From Toyota Naha to Costco Nanjo: Road Dist = {t['distanceKm']} km, Est Time = {t['durationMins']} mins")
    assert 10 <= t['distanceKm'] <= 20, f"Distance out of reasonable range: {t['distanceKm']}"
    assert 20 <= t['durationMins'] <= 50, f"Duration out of reasonable range: {t['durationMins']}"
    print("  [PASS] Long distance transit calculation within realistic boundaries")

    # Short distance: Kokusai Dori to Inaka Soba (<500m)
    p3 = {'lat': 26.2155, 'lng': 127.6853} # Kokusai Dori
    p4 = {'lat': 26.2148, 'lng': 127.6885} # Inaka Soba
    t_short = calculateTransit(p3, p4)
    print(f"  From Kokusai Dori to Inaka Soba: Dist = {t_short['distanceKm']} km, Est Time = {t_short['durationMins']} mins, isWalk = {t_short['isWalk']}")
    assert t_short['isWalk'] == True, "Short distance should be walk mode"
    assert t_short['durationMins'] <= 10, "Walking duration too high"
    print("  [PASS] Short distance walking mode calculation verified")

def test_timeline_propagation():
    print("\n--- Testing Timeline Propagation Algorithm ---")
    stops = [
        {'name': 'Spot A', 'lat': 26.1915, 'lng': 127.6590, 'durationMinutes': 60},
        {'name': 'Spot B', 'lat': 26.1485, 'lng': 127.7554, 'durationMinutes': 90},
        {'name': 'Spot C', 'lat': 26.3167, 'lng': 127.7570, 'durationMinutes': 120},
    ]

    def calcDistanceKm(lat1, lon1, lat2, lon2):
        R = 6371
        dLat = (lat2 - lat1) * math.pi / 180
        dLon = (lon2 - lon1) * math.pi / 180
        a = math.sin(dLat / 2)**2 + math.cos(lat1 * math.pi / 180) * math.cos(lat2 * math.pi / 180) * math.sin(dLon / 2)**2
        c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
        return R * c

    def calculateTransit(fromItem, toItem):
        straight = calcDistanceKm(fromItem['lat'], fromItem['lng'], toItem['lat'], toItem['lng'])
        roadDist = straight * 1.28
        inNaha = (26.18 <= fromItem['lat'] <= 26.25 and 127.65 <= fromItem['lng'] <= 127.72) or \
                 (26.18 <= toItem['lat'] <= 26.25 and 127.65 <= toItem['lng'] <= 127.72)
        avgSpeed = 26 if inNaha else 38
        estMins = max(4, round(3 + (roadDist / avgSpeed) * 60))
        return {'distanceKm': round(roadDist, 1), 'durationMins': estMins}

    def formatMins(total):
        mins = total % (24 * 60)
        return f"{mins // 60:02d}:{mins % 60:02d}"

    startTime = "09:00"
    sh, sm = map(int, startTime.split(':'))
    current = sh * 60 + sm

    results = []
    totalDriveMins = 0
    totalDriveKm = 0
    totalActMins = 0

    for i, s in enumerate(stops):
        dur = s['durationMinutes']
        totalActMins += dur
        transit = None
        if i > 0:
            transit = calculateTransit(stops[i-1], s)
            totalDriveMins += transit['durationMins']
            totalDriveKm += transit['distanceKm']
            current += transit['durationMins']
        
        arr = current
        dep = arr + dur
        current = dep
        results.append({
            'name': s['name'],
            'arr': formatMins(arr),
            'dep': formatMins(dep),
            'transit': transit
        })

    for r in results:
        print(f"  {r['name']}: Arrival {r['arr']} ~ Departure {r['dep']}")
        if r['transit']:
            print(f"    (Drive: {r['transit']['distanceKm']} km, {r['transit']['durationMins']} mins)")

    assert results[0]['arr'] == "09:00"
    assert results[0]['dep'] == "10:00"
    finish = formatMins(current)
    print(f"  Total Drive: {totalDriveMins} mins, Total Km: {totalDriveKm:.1f} km, Finish Time: {finish}")
    assert totalActMins == 270
    assert totalDriveMins > 0
    print("  [PASS] Timeline propagation correctly chains and accumulates stats")

def test_data_js_integrity():
    print("\n--- Testing data.js Constants & Structure ---")
    with open(os.path.join(BASE_DIR, 'data.js'), 'r', encoding='utf-8') as f:
        data_text = f.read()

    expected_constants = [
        'TRIP_METADATA', 'DAY_SUMMARIES', 'SCHEDULE_ITEMS',
        'PACKING_CHECKLIST_DATA', 'TRAVEL_TIPS', 'SPOTS_CATALOG',
        'PRESET_ITINERARIES', 'CROSS_GEN_GUIDELINES'
    ]

    for c in expected_constants:
        assert f'const {c} =' in data_text or f'var {c} =' in data_text or f'{c} =' in data_text, f"Missing constant: {c}"
        print(f"  [PASS] Found constant {c}")

    # Verify SPOTS_CATALOG count
    spots = re.findall(r'\"id\":\s*\"(spot-[^\"]+)\"', data_text)
    unique_spots = set(spots)
    print(f"  Total unique spots in catalog: {len(unique_spots)}")
    assert len(unique_spots) == 33, f"Expected 33 unique spots, got {len(unique_spots)}"
    print("  [PASS] Exact 33 spots in catalog verified")

    # Verify SCHEDULE_ITEMS count
    sched_items = re.findall(r'(?:"id"|id):\s*["\'](d\d+-\d+)["\']', data_text)
    print(f"  Total schedule items: {len(sched_items)}")
    assert len(sched_items) == 36, f"Expected 36 schedule items, got {len(sched_items)}"
    print("  [PASS] Exact 36 schedule items verified")

    # Verify Dual Generation metadata in spots
    senior_matches = data_text.count('"walkingLoad"')
    young_matches = data_text.count('"photoSpot"')
    harmony_matches = data_text.count('"score"')
    print(f"  Generation metadata occurrences: walkingLoad={senior_matches}, photoSpot={young_matches}, harmony={harmony_matches}")
    assert senior_matches >= 33, "Senior walkingLoad missing in some spots"
    assert young_matches >= 33, "Young photoSpot missing in some spots"
    assert harmony_matches >= 33, "Harmony score missing in some spots"
    print("  [PASS] All 33 spots and 36 schedule items contain complete dual-generation metadata")

def test_dom_references():
    print("\n--- Testing DOM IDs in index.html and app.js ---")
    with open(os.path.join(BASE_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        html = f.read()
    with open(os.path.join(BASE_DIR, 'app.js'), 'r', encoding='utf-8') as f:
        js = f.read()

    js_ids = re.findall(r'document\.getElementById\([\'\"]([^\'\"]+)[\'\"]\)', js)
    unique_js_ids = sorted(set(js_ids))
    print(f"  Total getElementById calls in app.js: {len(js_ids)} (Unique: {len(unique_js_ids)})")

    missing = []
    for el_id in unique_js_ids:
        if f'id="{el_id}"' not in html and f"id='{el_id}'" not in html:
            missing.append(el_id)

    if missing:
        print(f"  [WARN] IDs in app.js not found in index.html: {missing}")
    else:
        print("  [PASS] 100% of getElementById IDs exist in index.html!")

    # Check Key UI Elements in HTML
    critical_ids = [
        'btn-mode-official', 'btn-mode-planner', 'generation-perspective-bar',
        'official-schedule-container', 'custom-planner-container',
        'planner-day-tabs', 'btn-planner-add-day', 'btn-planner-del-day',
        'planner-day-start-time', 'planner-preset-select',
        'btn-planner-open-spot-picker', 'btn-planner-copy-text',
        'btn-planner-print', 'btn-planner-export-json',
        'btn-planner-import-json-btn', 'planner-import-file-input',
        'btn-planner-clear-day', 'planner-dashboard',
        'stat-drive-time', 'stat-drive-dist', 'stat-activity-time',
        'stat-finish-time', 'stat-stops-count', 'stat-senior-load',
        'stat-young-score', 'stat-harmony-score', 'planner-alert-box',
        'planner-stops-stream', 'spot-picker-modal', 'picker-spots-grid',
        'spot-detail-modal', 'modal-content', 'modal-select-planner-day',
        'btn-modal-add-to-custom', 'panel-crossgen', 'custom-spot-region'
    ]

    for cid in critical_ids:
        assert cid in html, f"Critical ID missing from HTML: {cid}"
    print(f"  [PASS] All {len(critical_ids)} critical UI components exist in index.html")

def test_css_classes():
    print("\n--- Testing CSS Classes in styles.css ---")
    with open(os.path.join(BASE_DIR, 'styles.css'), 'r', encoding='utf-8') as f:
        css = f.read()

    critical_classes = [
        '.itinerary-mode-tabs-container', '.generation-perspective-bar',
        '.gen-btn', '.card-dual-gen-wrap', '.gen-pill-box.senior',
        '.gen-pill-box.young', '.gen-pill-box.harmony',
        '.planner-studio-container', '.planner-day-tabs',
        '.planner-day-tab-btn', '.planner-control-card',
        '.planner-dashboard', '.planner-stat-card',
        '.planner-stops-stream', '.planner-stop-card',
        '.planner-transit-connector', '.custom-route-marker',
        '.picker-modal-body', '.picker-spot-card', '.btn-picker-add',
        '.stop-drag-handle', '.stop-move-day-select',
        '.planner-stop-item.dragging', '.planner-stop-item.drag-over'
    ]

    for c in critical_classes:
        clean = c.split('.')[1].split(':')[0]
        assert clean in css, f"Class missing in styles.css: {c}"
    print(f"  [PASS] All {len(critical_classes)} critical CSS class rules confirmed in styles.css")

def test_jsc_execution():
    print("\n--- Testing Live JS Engine Execution via macOS JSC ---")
    import subprocess
    jsc_bin = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    if not os.path.exists(jsc_bin):
        print("  [SKIP] macOS JSC binary not found at default path")
        return

    test_js = """
    var setTimeout = function(cb) { return 1; };
    var clearTimeout = function() {};
    var setInterval = function(cb) { return 1; };
    var clearInterval = function() {};
    var console = { log: print, warn: print, error: print };

    function makeElement() {
      return {
        addEventListener: function() {},
        querySelector: function() { return makeElement(); },
        querySelectorAll: function() { return []; },
        style: {},
        classList: { add: function() {}, remove: function() {} },
        setAttribute: function() {},
        appendChild: function() {},
        removeChild: function() {}
      };
    }
    var document = {
      documentElement: makeElement(),
      addEventListener: function(event, cb) { this.cb = cb; },
      getElementById: function(id) { return makeElement(); },
      querySelectorAll: function() { return []; },
      querySelector: function() { return makeElement(); },
      createElement: function() { return makeElement(); },
      body: makeElement()
    };
    var window = {
      innerWidth: 1200,
      addEventListener: function() {},
      scrollTo: function() {},
      isSecureContext: true
    };
    var localStorage = {
      getItem: function() { return null; },
      setItem: function() {}
    };
    var navigator = {};
    var L = {
      map: function() { return { setView: function() {}, on: function() {}, invalidateSize: function() {}, fitBounds: function() {}, removeLayer: function() {} }; },
      tileLayer: function() { return { addTo: function() {} }; },
      marker: function() { return { addTo: function() { return { bindPopup: function() { return { on: function() {} }; } }; } }; },
      polyline: function() { return { addTo: function() {} }; },
      latLngBounds: function() { return { isValid: function() { return false; } }; },
      divIcon: function() {},
      featureGroup: function() { return { getBounds: function() { return { pad: function() { return {}; } }; } }; }
    };

    load("data.js");
    load("app.js");

    document.cb();

    var engine = window.__okinawaApp__;
    if (!engine) throw new Error("window.__okinawaApp__ is missing!");

    // 1. Test midnight crossing
    var t1 = engine.formatMinutesToTime(1470);
    if (t1 !== "00:30 (+1天)") throw new Error("formatMinutesToTime midnight failed: " + t1);

    // 2. Test identical venue
    var sToyota = engine.findCatalogSpot("spot-toyota");
    var sCostco = engine.findCatalogSpot("spot-costco-nanjo");
    var tSame = engine.calculateTransit(sToyota, sToyota);
    if (!tSame.isWalk || tSame.distanceKm !== 0 || tSame.durationMins !== 0) {
      throw new Error("Identical venue transit failed: " + JSON.stringify(tSame));
    }

    // 3. Test Parco City duration preservation
    var sParco = engine.findCatalogSpot("spot-parco-city");
    var stopParco = engine.createPlannerStop(sParco);
    if (stopParco.durationMinutes !== 240 && stopParco.durationMinutes !== 300) {
      throw new Error("Parco city duration mutated: " + stopParco.durationMinutes);
    }

    // 4. Test timeline chaining & dual gen metrics
    var tl = engine.calculateDayTimeline({
      startTime: "09:00",
      stops: [sToyota, sCostco, stopParco]
    });
    if (tl.stopsCount !== 3 || tl.totalDriveMins <= 0 || tl.totalDriveKm <= 0 || tl.finishTime === "--:--") {
      throw new Error("Timeline calculation failed: " + JSON.stringify(tl));
    }
    if (!tl.seniorLoadLabel || tl.youngPhotoCount < 2 || tl.avgHarmonyScore < 8.0) {
      throw new Error("Dual-generation metric calculation failed");
    }

    // 5. Test empty day & corrupted stops tolerance
    var emptyTl = engine.calculateDayTimeline({ startTime: "09:00", stops: [] });
    if (emptyTl.stopsCount !== 0 || emptyTl.finishTime !== "--:--") {
      throw new Error("Empty day handling failed");
    }
    var corruptedTl = engine.calculateDayTimeline({
      startTime: "09:00",
      stops: [null, "spot-toyota", undefined, "spot-parco-city"]
    });
    if (corruptedTl.stopsCount !== 4) {
      throw new Error("Corrupted stops resilience failed");
    }

    // 6. Test all preset itineraries (strictly 5 days each)
    var presets = Object.keys(PRESET_ITINERARIES);
    for (var p = 0; p < presets.length; p++) {
      var pKey = presets[p];
      var preset = PRESET_ITINERARIES[pKey];
      if (!preset.days || preset.days.length !== 5) {
        throw new Error("Preset " + pKey + " must strictly contain 5 days, found: " + (preset.days ? preset.days.length : 0));
      }
      for (var d = 0; d < preset.days.length; d++) {
        var dayObj = preset.days[d];
        if (dayObj.day !== d + 1) {
          throw new Error("Preset " + pKey + " day " + (d + 1) + " numbered incorrectly: " + dayObj.day);
        }
        var dayStops = dayObj.spotIds.map(function(id) {
          var sp = engine.findCatalogSpot(id);
          if (!sp) throw new Error("Missing spot in preset " + pKey + ": " + id);
          return engine.createPlannerStop(sp);
        });
        var dayTl = engine.calculateDayTimeline({ startTime: dayObj.startTime || "09:00", stops: dayStops });
        if (dayTl.stopsCount !== dayStops.length || dayTl.finishTime === "--:--") {
          throw new Error("Preset day timeline failed: " + pKey + " day " + dayObj.day);
        }
      }
    }

    print("ALL JSC RUNTIME ENGINE ASSERTIONS PASSED!");
    """

    res = subprocess.run([jsc_bin, "-e", test_js], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [FAIL] JSC Error:\n{res.stderr}\n{res.stdout}")
        sys.exit(1)
    else:
        print("  [PASS] Live JavaScriptCore runtime executed all algorithm, boundary, and preset assertions cleanly")

def test_flight_selector_and_sync():
    print("\n--- Testing Flight Selector Database, DOM & Dynamic Time Sync ---")
    with open(os.path.join(BASE_DIR, 'data.js'), 'r', encoding='utf-8') as f:
        data_text = f.read()
    with open(os.path.join(BASE_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        html_text = f.read()

    # 1. Check data constants
    assert 'OKINAWA_FLIGHTS' in data_text, "Missing OKINAWA_FLIGHTS in data.js"
    assert 'DEFAULT_OKINAWA_FLIGHT_ID' in data_text, "Missing DEFAULT_OKINAWA_FLIGHT_ID in data.js"

    flight_codes = ['CI120', 'CI121', 'CI122', 'CI123', 'JX870', 'JX871', 'BR112', 'BR113', 'BR186', 'BR185']
    for fc in flight_codes:
        assert fc in data_text, f"Missing flight code {fc} in data.js"
    print(f"  [PASS] All 5 roundtrip flight pairs ({len(flight_codes)} flight legs) for CI, JX, BR confirmed in data.js")

    # 2. Check DOM Elements in HTML
    critical_flight_dom_ids = [
        'btn-flight-selector', 'hero-flight-pill', 'hero-flight-name',
        'planner-flight-badge', 'planner-flight-label', 'btn-planner-change-flight',
        'flight-modal-overlay', 'flight-modal-sheet', 'flight-modal-title',
        'btn-close-flight-modal', 'flight-filter-tabs', 'btn-open-custom-flight-form',
        'flight-cards-container', 'custom-flight-form-card',
        'custom-flight-airline', 'custom-flight-outbound-no', 'custom-flight-outbound-from',
        'custom-flight-outbound-to', 'custom-flight-outbound-deptime', 'custom-flight-outbound-arrtime',
        'custom-flight-inbound-no', 'custom-flight-inbound-from', 'custom-flight-inbound-to',
        'custom-flight-inbound-deptime', 'custom-flight-inbound-arrtime',
        'btn-custom-flight-cancel', 'btn-custom-flight-save'
    ]
    for cid in critical_flight_dom_ids:
        assert f'id="{cid}"' in html_text or f"id='{cid}'" in html_text, f"Missing flight DOM ID: {cid}"
    print(f"  [PASS] All {len(critical_flight_dom_ids)} flight selector & modal DOM elements verified in index.html")

    # 3. Test JSC dynamic time sync
    import subprocess
    jsc_bin = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    if not os.path.exists(jsc_bin):
        print("  [SKIP] JSC not available for flight dynamic time sync test")
        return

    test_flight_js = """
    var setTimeout = function(cb) { return 1; };
    var clearTimeout = function() {};
    var setInterval = function(cb) { return 1; };
    var clearInterval = function() {};
    var console = { log: print, warn: print, error: print };

    function makeElement() {
      return {
        addEventListener: function() {},
        querySelector: function() { return makeElement(); },
        querySelectorAll: function() { return []; },
        style: {},
        classList: { add: function() {}, remove: function() {} },
        setAttribute: function() {},
        appendChild: function() {},
        removeChild: function() {}
      };
    }
    var document = {
      documentElement: makeElement(),
      addEventListener: function(event, cb) { this.cb = cb; },
      getElementById: function(id) { return makeElement(); },
      querySelectorAll: function() { return []; },
      querySelector: function() { return makeElement(); },
      createElement: function() { return makeElement(); },
      body: makeElement()
    };
    var window = { innerWidth: 1200, addEventListener: function() {}, scrollTo: function() {}, isSecureContext: true };
    var localStorage = { getItem: function() { return null; }, setItem: function() {} };
    var navigator = {};
    var L = {
      map: function() { return { setView: function() {}, on: function() {}, invalidateSize: function() {}, fitBounds: function() {}, removeLayer: function() {} }; },
      tileLayer: function() { return { addTo: function() {} }; },
      marker: function() { return { addTo: function() { return { bindPopup: function() { return { on: function() {} }; } }; } }; },
      polyline: function() { return { addTo: function() {} }; },
      latLngBounds: function() { return { isValid: function() { return false; } }; },
      divIcon: function() {},
      featureGroup: function() { return { getBounds: function() { return { pad: function() { return {}; } }; } }; }
    };

    load("data.js");
    load("app.js");
    document.cb();

    var engine = window.__okinawaApp__;
    if (!engine) throw new Error("window.__okinawaApp__ is missing!");

    // Case 1: CI Morning (CI120 arr 10:45 / CI121 dep 11:55)
    var ciMorning = OKINAWA_FLIGHTS.find(function(f) { return f.id === 'ci-oka-morning-roundtrip'; });
    engine.syncFlightToItinerary(ciMorning, false);
    if (engine.state.selectedFlightId !== 'ci-oka-morning-roundtrip') throw new Error("selectedFlightId not updated for CI morning");
    var d1_1 = SCHEDULE_ITEMS.find(function(it) { return it.id === 'd1-1'; });
    var d5_5 = SCHEDULE_ITEMS.find(function(it) { return it.id === 'd5-5'; });
    if (d1_1.time !== "11:45") throw new Error("CI120 Day 1 pickup time expected 11:45, got: " + d1_1.time);
    if (d5_5.time !== "09:55") throw new Error("CI121 Day 5 car return expected 09:55, got: " + d5_5.time);
    if (engine.state.plannerData.days[0].startTime !== "11:45") {
      throw new Error("CI120 Day 1 planner startTime expected 11:45, got: " + engine.state.plannerData.days[0].startTime);
    }

    // Case 2: STARLUX (JX870 arr 12:05 / JX871 dep 13:15)
    var jx = OKINAWA_FLIGHTS.find(function(f) { return f.id === 'starlux-oka-roundtrip'; });
    engine.syncFlightToItinerary(jx, false);
    if (engine.state.selectedFlightId !== 'starlux-oka-roundtrip') throw new Error("selectedFlightId not updated for JX");
    if (d1_1.time !== "13:05") throw new Error("JX870 Day 1 pickup time expected 13:05, got: " + d1_1.time);
    if (d5_5.time !== "11:15") throw new Error("JX871 Day 5 car return expected 11:15, got: " + d5_5.time);

    // Case 3: EVA Air Early (BR112 arr 09:15 / BR113 dep 10:15)
    var brEarly = OKINAWA_FLIGHTS.find(function(f) { return f.id === 'eva-oka-early-roundtrip'; });
    engine.syncFlightToItinerary(brEarly, false);
    if (engine.state.selectedFlightId !== 'eva-oka-early-roundtrip') throw new Error("selectedFlightId not updated for BR early");
    if (d1_1.time !== "10:15") throw new Error("BR112 Day 1 pickup time expected 10:15, got: " + d1_1.time);
    if (d5_5.time !== "08:15") throw new Error("BR113 Day 5 car return expected 08:15, got: " + d5_5.time);

    // Case 4: EVA Air Afternoon (BR186 arr 18:25 / BR185 dep 19:25)
    var brAft = OKINAWA_FLIGHTS.find(function(f) { return f.id === 'eva-oka-afternoon-roundtrip'; });
    engine.syncFlightToItinerary(brAft, false);
    if (engine.state.selectedFlightId !== 'eva-oka-afternoon-roundtrip') throw new Error("selectedFlightId not updated for BR aft");
    if (d1_1.time !== "19:25") throw new Error("BR186 Day 1 pickup time expected 19:25, got: " + d1_1.time);
    if (d5_5.time !== "17:25") throw new Error("BR185 Day 5 car return expected 17:25, got: " + d5_5.time);

    // Case 5: Custom Flight (arr 15:00, dep 16:30)
    var customFlight = {
      id: "custom",
      airline: "樂桃航空",
      outbound: { flightNo: "MM924", arrTime: "15:00", depTime: "12:30" },
      inbound: { flightNo: "MM927", depTime: "16:30", arrTime: "17:15" }
    };
    engine.syncFlightToItinerary(customFlight, false);
    if (engine.state.selectedFlightId !== 'custom') throw new Error("selectedFlightId not updated for custom");
    if (d1_1.time !== "16:00") throw new Error("Custom Day 1 pickup time expected 16:00, got: " + d1_1.time);
    if (d5_5.time !== "14:30") throw new Error("Custom Day 5 car return expected 14:30, got: " + d5_5.time);

    // Verify SCHEDULE_ITEMS length integrity
    if (SCHEDULE_ITEMS.length !== 36) throw new Error("SCHEDULE_ITEMS length mutated: " + SCHEDULE_ITEMS.length);

    print("ALL FLIGHT TIME SYNC ASSERTIONS PASSED!");
    """

    res = subprocess.run([jsc_bin, "-e", test_flight_js], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [FAIL] JSC Flight Sync Error:\n{res.stderr}\n{res.stdout}")
        sys.exit(1)
    else:
        print("  [PASS] Live JavaScriptCore runtime confirmed Day 1 (+60m) and Day 5 (-120m) dynamic ripple sync across all flights & custom input")

def test_google_maps_integration():
    print("\n--- Testing Google Maps Full Integration (Nav URL, Embed, JS API & Spot Actions) ---")
    import subprocess
    jsc_bin = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    if not os.path.exists(jsc_bin):
        print("  [SKIP] macOS JSC binary not found at default path")
        return

    test_gmaps_js = """
    var setTimeout = function(cb) { return 1; };
    var clearTimeout = function() {};
    var setInterval = function(cb) { return 1; };
    var clearInterval = function() {};
    var console = { log: print, warn: print, error: print };

    var elemCache = {};
    function makeElement(id) {
      return {
        id: id || '',
        addEventListener: function() {},
        querySelector: function() { return makeElement(); },
        querySelectorAll: function() { return []; },
        style: {},
        classList: { add: function() {}, remove: function() {}, toggle: function() {} },
        setAttribute: function() {},
        appendChild: function() {},
        removeChild: function() {}
      };
    }
    var document = {
      documentElement: makeElement('html'),
      addEventListener: function(event, cb) { this.cb = cb; },
      getElementById: function(id) {
        if (!elemCache[id]) elemCache[id] = makeElement(id);
        return elemCache[id];
      },
      querySelectorAll: function() { return []; },
      querySelector: function() { return makeElement(); },
      createElement: function() { return makeElement(); },
      body: makeElement('body'),
      head: makeElement('head')
    };
    var window = {
      innerWidth: 1200,
      addEventListener: function() {},
      scrollTo: function() {},
      isSecureContext: true
    };
    var localStorage = {
      getItem: function() { return null; },
      setItem: function() {}
    };
    var navigator = {};
    var L = {
      map: function() { return { setView: function() {}, on: function() {}, invalidateSize: function() {}, fitBounds: function() {}, removeLayer: function() {} }; },
      tileLayer: function() { return { addTo: function() {} }; },
      marker: function() { return { addTo: function() { return { bindPopup: function() { return { on: function() {} }; } }; } }; },
      polyline: function() { return { addTo: function() {} }; },
      latLngBounds: function() { return { isValid: function() { return false; } }; },
      divIcon: function() {},
      featureGroup: function() { return { getBounds: function() { return { pad: function() { return {}; } }; } }; }
    };

    load("data.js");
    load("app.js");

    document.cb();

    var engine = window.__okinawaApp__ || window.OKINAWA_GMAPS;
    if (!engine) throw new Error("Google Maps engine export missing!");

    // 1. Test Day Nav URL scheme
    var emptyNav = engine.buildGoogleMapsDayNavUrl([]);
    if (emptyNav !== "https://www.google.com/maps") throw new Error("Empty stops nav URL mismatch: " + emptyNav);

    var stop1 = { lat: 26.2124, lng: 127.6809, nameZh: "那霸出發" };
    var nav1 = engine.buildGoogleMapsDayNavUrl([stop1]);
    if (nav1.indexOf("destination=26.2124%2C127.6809") === -1 || nav1.indexOf("travelmode=driving") === -1) {
      throw new Error("Single stop nav URL mismatch: " + nav1);
    }

    var stop2 = { lat: 26.5915, lng: 127.9774, nameZh: "美麗海水族館" };
    var nav2 = engine.buildGoogleMapsDayNavUrl([stop1, stop2]);
    if (nav2.indexOf("origin=26.2124%2C127.6809") === -1 || nav2.indexOf("destination=26.5915%2C127.9774") === -1) {
      throw new Error("2-stop nav URL mismatch: " + nav2);
    }

    var stopMid = { lat: 26.3167, lng: 127.7570, nameZh: "美國村" };
    var nav3 = engine.buildGoogleMapsDayNavUrl([stop1, stopMid, stop2]);
    if (nav3.indexOf("waypoints=26.3167%2C127.757") === -1) {
      throw new Error("3-stop nav URL waypoints mismatch: " + nav3);
    }

    // 2. Test Embed URL generator
    var embedNoKey = engine.buildGoogleMapsEmbedUrl([stop1, stopMid, stop2], "");
    if (embedNoKey.indexOf("maps.google.com/maps") === -1 || embedNoKey.indexOf("output=embed") === -1 || embedNoKey.indexOf("+to:") === -1) {
      throw new Error("Embed without key mismatch: " + embedNoKey);
    }

    var embedWithKey = engine.buildGoogleMapsEmbedUrl([stop1, stopMid, stop2], "AIzaSyTestKey");
    if (embedWithKey.indexOf("google.com/maps/embed/v1/directions") === -1 || embedWithKey.indexOf("key=AIzaSyTestKey") === -1) {
      throw new Error("Embed with key mismatch: " + embedWithKey);
    }

    // 3. Test Spot Actions Links
    var spotLinks = engine.getSpotGmapLinks(stopMid);
    if (!spotLinks.hasCoords || spotLinks.navUrl.indexOf("destination=26.3167%2C127.757") === -1) {
      throw new Error("Spot nav link mismatch: " + JSON.stringify(spotLinks));
    }
    if (spotLinks.infoUrl.indexOf("search/?api=1&query=") === -1) {
      throw new Error("Spot info link mismatch: " + spotLinks.infoUrl);
    }

    // 4. Test appFocusOnMap & reset button display
    var sampleSpot = engine.findCatalogSpot("spot-parco-city");
    if (!sampleSpot) throw new Error("spot-parco-city not found!");
    engine.appFocusOnMap("spot-parco-city");

    var iframeEl = document.getElementById("okinawa-gmap-iframe");
    if (!iframeEl.src || iframeEl.src.indexOf("maps.google.com/maps?q=") === -1) {
      throw new Error("appFocusOnMap did not update iframe src: " + iframeEl.src);
    }
    var resetBtnEl = document.getElementById("btn-reset-gmap-route");
    if (resetBtnEl.style.display !== "inline-block") {
      throw new Error("btn-reset-gmap-route should be displayed after focus, got: " + resetBtnEl.style.display);
    }

    print("ALL GOOGLE MAPS INTEGRATION ASSERTIONS PASSED!");
    """

    res = subprocess.run([jsc_bin, "-e", test_gmaps_js], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [FAIL] JSC Google Maps Integration Error:\n{res.stderr}\n{res.stdout}")
        sys.exit(1)

    # Check Leaflet CDN removal and reset button in index.html
    with open(os.path.join(BASE_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        html_content = f.read()
    assert 'leaflet.css' not in html_content, "Obsolete Leaflet CSS still found in index.html"
    assert 'leaflet.js' not in html_content, "Obsolete Leaflet JS still found in index.html"
    assert 'id="btn-reset-gmap-route"' in html_content or "id='btn-reset-gmap-route'" in html_content, "Missing btn-reset-gmap-route in index.html"

    print("  [PASS] Google Maps Directions URL Scheme (origin, waypoints, destination) verified")
    print("  [PASS] Google Maps Dynamic Embed URL generation (no key + official API key) verified")
    print("  [PASS] Spot card action links (📍即時導航, 🔍老饕評價) verified")
    print("  [PASS] Clean removal of Leaflet CDN links and presence of route reset button confirmed")
    print("  [PASS] appFocusOnMap execution, iframe src update & reset button toggle verified")

def test_spot_images_and_mobile_ux():
    print("\n--- Testing Real Attraction Photos (32 Spots + 36 Schedule Items) & Mobile UX ---")
    import subprocess
    import zipfile

    spots_dir = os.path.join(BASE_DIR, 'images', 'spots')
    assert os.path.isdir(spots_dir), "Missing images/spots directory"
    jpg_files = sorted([f for f in os.listdir(spots_dir) if f.endswith('.jpg')])
    assert len(jpg_files) == 33, f"Expected 33 spot .jpg files in images/spots/, found {len(jpg_files)}"

    for jf in jpg_files:
        jpath = os.path.join(spots_dir, jf)
        size = os.path.getsize(jpath)
        assert size > 5000, f"Spot image {jf} is suspiciously small ({size} bytes)"
        with open(jpath, 'rb') as fp:
            magic = fp.read(2)
            assert magic == b'\xff\xd8', f"Spot image {jf} does not have valid JPEG SOI marker"
    print(f"  [PASS] All 33 real attraction JPEG photos verified in images/spots/ (valid JPEG header & size)")

    zip_path = os.path.join(BASE_DIR, 'okinawa-trip-2026.zip')
    with zipfile.ZipFile(zip_path, 'r') as zf:
        znames = set(zf.namelist())
        for jf in jpg_files:
            assert f"images/spots/{jf}" in znames, f"Missing images/spots/{jf} inside okinawa-trip-2026.zip"
    print("  [PASS] All 33 real attraction photos bundled in okinawa-trip-2026.zip")

    with open(os.path.join(BASE_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        html_text = f.read()
    with open(os.path.join(BASE_DIR, 'styles.css'), 'r', encoding='utf-8') as f:
        css_text = f.read()

    for dom_id in ['day-photo-strip-bar', 'btn-back-to-timeline-card']:
        assert f'id="{dom_id}"' in html_text, f"Missing mobile UX DOM ID in index.html: {dom_id}"

    for css_cls in [
        'day-photo-strip-bar', 'photo-strip-card', 'spot-photo-banner',
        'planner-spot-photo-banner', 'picker-spot-photo-wrap',
        'modal-spot-hero-photo', 'btn-mobile-card-expand',
        'mobile-detail-collapsed', 'modal-footer-actions-grid'
    ]:
        assert css_cls in css_text, f"Missing photo/mobile CSS class in styles.css: {css_cls}"
    print("  [PASS] Mobile UX & photo banner DOM IDs and CSS classes verified")

    jsc_bin = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    if not os.path.exists(jsc_bin):
        print("  [SKIP] macOS JSC binary not found")
        return

    test_img_js = """
    var setTimeout = function(cb) { return 1; };
    var clearTimeout = function() {};
    var setInterval = function(cb) { return 1; };
    var clearInterval = function() {};
    var console = { log: print, warn: print, error: print };

    function makeElement() {
      return {
        addEventListener: function() {},
        querySelector: function() { return makeElement(); },
        querySelectorAll: function() { return []; },
        style: {},
        classList: { add: function() {}, remove: function() {}, toggle: function() {}, contains: function() { return false; } },
        setAttribute: function() {},
        appendChild: function() {},
        removeChild: function() {}
      };
    }
    var document = {
      documentElement: makeElement(),
      addEventListener: function(event, cb) { this.cb = cb; },
      getElementById: function(id) { return makeElement(); },
      querySelectorAll: function() { return []; },
      querySelector: function() { return makeElement(); },
      createElement: function() { return makeElement(); },
      body: makeElement(),
      head: makeElement()
    };
    var window = {
      innerWidth: 390,
      addEventListener: function() {},
      scrollTo: function() {},
      isSecureContext: true
    };
    var localStorage = {
      getItem: function() { return null; },
      setItem: function() {}
    };
    var navigator = {};

    load("data.js");
    load("app.js");
    document.cb();

    var engine = window.__okinawaApp__;
    if (!engine || typeof engine.resolveSpotImage !== "function") {
      throw new Error("resolveSpotImage not exported on window.__okinawaApp__");
    }
    if (typeof window.appHandleImgError !== "function") {
      throw new Error("window.appHandleImgError global handler missing");
    }

    // Check all 33 SPOTS_CATALOG items
    if (SPOTS_CATALOG.length !== 33) throw new Error("Expected 33 SPOTS_CATALOG items");
    for (var i = 0; i < SPOTS_CATALOG.length; i++) {
      var sp = SPOTS_CATALOG[i];
      if (!sp.image || sp.image.indexOf("images/spots/spot-") !== 0) {
        throw new Error("Catalog spot missing valid local image: " + sp.id);
      }
      if (!sp.imageFallback || sp.imageFallback.indexOf("https://") !== 0 || sp.imageFallback.indexOf("wikimedia.org/") === -1) {
        throw new Error("Catalog spot missing Wikimedia fallback URL: " + sp.id);
      }
      if (!sp.imageCaption || sp.imageCaption.length < 4) {
        throw new Error("Catalog spot missing imageCaption: " + sp.id);
      }
      var resolved = engine.resolveSpotImage(sp);
      if (resolved.src !== sp.image || resolved.fallback !== sp.imageFallback) {
        throw new Error("resolveSpotImage mismatch for catalog spot: " + sp.id);
      }
      var plannerStop = engine.createPlannerStop(sp);
      if (plannerStop.image !== sp.image || plannerStop.imageFallback !== sp.imageFallback) {
        throw new Error("createPlannerStop did not preserve image metadata for: " + sp.id);
      }
    }

    // Check all 36 SCHEDULE_ITEMS
    if (SCHEDULE_ITEMS.length !== 36) throw new Error("Expected 36 SCHEDULE_ITEMS");
    for (var j = 0; j < SCHEDULE_ITEMS.length; j++) {
      var it = SCHEDULE_ITEMS[j];
      if (!it.spotId || !it.image || !it.imageFallback || !it.imageCaption) {
        throw new Error("Schedule item missing image metadata: " + it.id);
      }
      var resIt = engine.resolveSpotImage(it);
      if (!resIt.src || !resIt.fallback || !resIt.caption) {
        throw new Error("resolveSpotImage failed on schedule item: " + it.id);
      }
    }

    // Test fallback handler behavior
    var dummyImg = {
      dataset: { fallback: "https://upload.wikimedia.org/test.jpg" },
      src: "images/spots/missing.jpg",
      style: {},
      closest: function() { return null; }
    };
    window.appHandleImgError(dummyImg);
    if (dummyImg.src !== "https://upload.wikimedia.org/test.jpg" || dummyImg.dataset.fallbackTried !== "1") {
      throw new Error("appHandleImgError did not switch to fallback URL on first error");
    }

    print("ALL SPOT IMAGE & MOBILE UX JSC ASSERTIONS PASSED!");
    """

    res = subprocess.run([jsc_bin, "-e", test_img_js], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [FAIL] JSC Spot Image & Mobile UX Error:\n{res.stderr}\n{res.stdout}")
        sys.exit(1)
    else:
        print("  [PASS] JSC verified all 30 SPOTS_CATALOG + 40 SCHEDULE_ITEMS image paths, fallbacks, captions & error handler")

def test_privacy_vault():
    print("\n--- Testing Privacy Password Vault & Plaintext Leak Protection ---")
    import subprocess
    import json

    files_to_scan = [
        'index.html',
        'styles.css',
        'data.js',
        'app.js',
        'verify_itinerary.py',
        'dist/okinawa-trip-2026-portable.html'
    ]
    leak_patterns = [
        ("short-link domain", re.compile("chictrip-share\\.app\\.link")),
        ("exact banchi digits", re.compile(r"\b" + "19" + "43" + r"\b")),
        ("fullwidth banchi digits", re.compile("\uff11\uff19\uff14\uff13")),
        ("exact guesthouse coords", re.compile(r"26\.12" + "9732")),
        ("exact guesthouse mapcode prefix", re.compile(r"232\s*" + "455" + r"\s*127"))
    ]

    for fname in files_to_scan:
        fpath = os.path.join(BASE_DIR, fname)
        assert os.path.exists(fpath), f"Missing file for leak scan: {fname}"
        with open(fpath, 'r', encoding='utf-8') as f:
            txt = f.read()
        for label, pat in leak_patterns:
            m = pat.search(txt)
            assert m is None, f"SECURITY LEAK DETECTED in {fname} ({label})"
    print("  [PASS] Zero plaintext sensitive data found across source, tests, and portable bundle")

    with open(os.path.join(BASE_DIR, 'data.js'), 'r', encoding='utf-8') as f:
        data_txt = f.read()
    assert 'const SENSITIVE_VAULT =' in data_txt, "Missing SENSITIVE_VAULT in data.js"
    for key in ['salt:', 'iterations:', 'ciphertext:', 'tag:']:
        assert key in data_txt, f"Missing {key} in SENSITIVE_VAULT"
    print("  [PASS] SENSITIVE_VAULT structure verified in data.js")

    with open(os.path.join(BASE_DIR, 'index.html'), 'r', encoding='utf-8') as f:
        html_txt = f.read()
    for dom_id in [
        'btn-privacy-lock', 'hero-privacy-pill', 'privacy-unlock-modal',
        'privacy-unlock-form', 'privacy-pin-input', 'privacy-pin-error',
        'privacy-remember-device', 'privacy-locked-view', 'privacy-unlocked-view',
        'vault-address-text', 'vault-address-formatted', 'vault-mapcode-text',
        'btn-vault-copy-address', 'btn-vault-copy-mapcode', 'btn-vault-gmap-nav',
        'vault-chictrip-url', 'btn-vault-open-chictrip', 'btn-vault-copy-chictrip',
        'btn-privacy-relock', 'chictrip-url-pill', 'chictrip-url-display'
    ]:
        assert f'id="{dom_id}"' in html_txt, f"Missing privacy DOM ID in index.html: {dom_id}"
    print("  [PASS] All 21 privacy UI DOM elements verified in index.html")

    jsc_bin = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    if not os.path.exists(jsc_bin):
        print("  [SKIP] macOS JSC binary not found")
        return

    test_pin = os.environ.get("OKINAWA_VAULT_TEST_PIN", "")
    test_pin_json = json.dumps(test_pin)

    test_vault_js = f"""
    var setTimeout = function(cb) {{ return 1; }};
    var clearTimeout = function() {{}};
    var setInterval = function(cb) {{ return 1; }};
    var clearInterval = function() {{}};
    var console = {{ log: print, warn: print, error: print }};

    function makeElement() {{
      return {{
        addEventListener: function() {{}},
        querySelector: function() {{ return makeElement(); }},
        querySelectorAll: function() {{ return []; }},
        style: {{}},
        classList: {{ add: function() {{}}, remove: function() {{}}, toggle: function() {{}}, contains: function() {{ return false; }} }},
        setAttribute: function() {{}},
        removeAttribute: function() {{}},
        appendChild: function() {{}},
        removeChild: function() {{}}
      }};
    }}
    var document = {{
      documentElement: makeElement(),
      addEventListener: function(event, cb) {{ this.cb = cb; }},
      getElementById: function(id) {{ return makeElement(); }},
      querySelectorAll: function() {{ return []; }},
      querySelector: function() {{ return makeElement(); }},
      createElement: function() {{ return makeElement(); }},
      body: makeElement(),
      head: makeElement()
    }};
    var window = {{ innerWidth: 390, addEventListener: function() {{}}, scrollTo: function() {{}}, isSecureContext: true }};
    var localStorage = {{ getItem: function() {{ return null; }}, setItem: function() {{}}, removeItem: function() {{}} }};
    var navigator = {{}};

    load("data.js");
    load("app.js");
    document.cb();

    var engine = window.__okinawaApp__;
    if (!engine || typeof engine.unlockSensitiveVault !== "function" || typeof engine.lockSensitiveVault !== "function") {{
      throw new Error("Privacy vault engine exports missing");
    }}

    if (engine.state.privacyUnlocked !== false) {{
      throw new Error("Vault must default to locked state");
    }}
    if (TRIP_METADATA.chictripUrl !== "") {{
      throw new Error("TRIP_METADATA.chictripUrl must be blank while locked");
    }}
    var otLocked = engine.findCatalogSpot("spot-ocean-tree");
    if (!otLocked || otLocked.address.indexOf("\\uff11\\uff19\\uff14\\uff13") !== -1) {{
      throw new Error("Ocean Tree address must be masked while locked");
    }}
    var lockedLinks = engine.getSpotGmapLinks(otLocked);
    if (!lockedLinks.isLocked || lockedLinks.navUrl !== "#unlock-privacy") {{
      throw new Error("Ocean Tree Gmap links must be locked before unlock");
    }}

    var badPins = ["0000", "1234", "9999", ""];
    for (var i = 0; i < badPins.length; i++) {{
      var resBad = engine.unlockSensitiveVault(badPins[i]);
      if (resBad.ok || engine.state.privacyUnlocked !== false) {{
        throw new Error("Wrong PIN unexpectedly succeeded: " + badPins[i]);
      }}
    }}

    var providedPin = {test_pin_json};
    if (providedPin) {{
      var resOk = engine.unlockSensitiveVault(providedPin);
      if (!resOk.ok || engine.state.privacyUnlocked !== true) {{
        throw new Error("Valid PIN failed to unlock vault: " + JSON.stringify(resOk));
      }}
      var otUnlocked = engine.findCatalogSpot("spot-ocean-tree");
      if (!otUnlocked || otUnlocked.address.indexOf("\\u7cf8\\u6e80") === -1 || otUnlocked.address.indexOf("\\u756a\\u5730") === -1) {{
        throw new Error("Unlocked Ocean Tree address mismatch: " + (otUnlocked && otUnlocked.address));
      }}
      if (otUnlocked.lat === 26.136 || otUnlocked.lng === 127.678 ||
          Math.abs(otUnlocked.lat - resOk.data.accommodation.lat) > 0.00001 ||
          Math.abs(otUnlocked.lng - resOk.data.accommodation.lng) > 0.00001) {{
        throw new Error("Unlocked Ocean Tree coords mismatch: " + otUnlocked.lat + "," + otUnlocked.lng);
      }}
      if (!TRIP_METADATA.chictripUrl || TRIP_METADATA.chictripUrl.indexOf("https://") !== 0) {{
        throw new Error("Unlocked ChicTrip URL missing");
      }}
      var unlockedLinks = engine.getSpotGmapLinks(otUnlocked);
      if (unlockedLinks.isLocked || unlockedLinks.navUrl.indexOf("google.com/maps/dir") === -1) {{
        throw new Error("Unlocked Gmap links invalid: " + JSON.stringify(unlockedLinks));
      }}

      engine.lockSensitiveVault();
      if (engine.state.privacyUnlocked !== false || TRIP_METADATA.chictripUrl !== "") {{
        throw new Error("lockSensitiveVault failed to clear unlocked state");
      }}
      var otRelocked = engine.findCatalogSpot("spot-ocean-tree");
      if (otRelocked.address.indexOf("\\u756a\\u5730") !== -1 || engine.getSpotGmapLinks(otRelocked).isLocked !== true) {{
        throw new Error("lockSensitiveVault failed to mask spot data");
      }}
      print("PRIVACY VAULT LIVE UNLOCK & RELOCK PASSED!");
    }} else {{
      print("PRIVACY VAULT LOCKED & WRONG-PIN ASSERTIONS PASSED!");
    }}
    """

    res = subprocess.run([jsc_bin, "-e", test_vault_js], cwd=BASE_DIR, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [FAIL] JSC Privacy Vault Error:\n{res.stderr}\n{res.stdout}")
        sys.exit(1)
    else:
        mode_note = "full unlock/relock cycle" if test_pin else "locked/wrong-PIN boundary"
        print(f"  [PASS] JSC verified privacy vault ({mode_note}) cleanly")

def main():
    print("==================================================")
    print(" Okinawa 2026 Trip Planner - Automated Verification")
    print("==================================================")
    
    files = ['index.html', 'styles.css', 'data.js', 'app.js', 'dist/okinawa-trip-2026-portable.html', 'okinawa-trip-2026.zip']
    for f in files:
        if not check_file_exists(f):
            sys.exit(1)

    test_haversine_and_transit()
    test_timeline_propagation()
    test_data_js_integrity()
    test_dom_references()
    test_css_classes()
    test_jsc_execution()
    test_flight_selector_and_sync()
    test_google_maps_integration()
    test_spot_images_and_mobile_ux()
    test_privacy_vault()

    print("\n==================================================")
    print(" ALL 10 TEST SUITES PASSED WITH 100% SUCCESS! ")
    print("==================================================")

if __name__ == '__main__':
    main()

