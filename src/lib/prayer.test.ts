import { describe, it, expect } from "vitest";
import { getTimes, addMinutes, minutesLabel, iqamaRemaining, atTime, adhanStatus } from "./prayer";
import { MOSQUES } from "@/data/mosques";

describe("prayer data", () => {
  it("28 Nov matches the official table", () => {
    const t = getTimes(new Date(2026, 10, 28));
    expect(t).toEqual({ fajr: "04:34", sunrise: "05:49", dhuhr: "11:32", asr: "14:46", maghrib: "17:12", isha: "18:22" });
  });
  it("iqama = adhan + mosque minutes", () => {
    expect(addMinutes("04:34", 15)).toBe("04:49");
  });
  it("has all 24 mosques", () => expect(MOSQUES).toHaveLength(24));
  it("labels", () => { expect(minutesLabel(5)).toBe("5 دقائق"); expect(minutesLabel(15)).toBe("15 دقيقة"); });
});

describe("iqama countdown", () => {
  it("counts down to today's iqama before it starts", () => {
    expect(iqamaRemaining(new Date(2026, 10, 28, 4, 48, 59), "fajr", 15))
      .toEqual({ due: false, remainingMs: 1000 });
  });
  it("holds the due state for one full minute from 04:49", () => {
    expect(iqamaRemaining(new Date(2026, 10, 28, 4, 49, 0), "fajr", 15))
      .toEqual({ due: true, remainingMs: 0, phase: "iqama" });
    expect(iqamaRemaining(new Date(2026, 10, 28, 4, 49, 59, 999), "fajr", 15))
      .toEqual({ due: true, remainingMs: 0, phase: "iqama" });
  });
  it("shows prayer time for 15 minutes after the iqama minute", () => {
    for (const now of [new Date(2026, 10, 28, 4, 50), new Date(2026, 10, 28, 5, 4, 59, 999)]) {
      expect(iqamaRemaining(now, "fajr", 15).phase).toBe("prayer");
    }
  });
  it("shows prayer ended for the following 15 minutes", () => {
    for (const now of [new Date(2026, 10, 28, 5, 5), new Date(2026, 10, 28, 5, 19, 59, 999)]) {
      expect(iqamaRemaining(now, "fajr", 15).phase).toBe("ended");
    }
  });
  it("switches to tomorrow's actual adhan plus the same offset after 31 minutes", () => {
    const now = new Date(2026, 10, 28, 5, 20);
    const tomorrow = new Date(2026, 10, 29);
    const expected = atTime(tomorrow, addMinutes(getTimes(tomorrow).fajr, 15));
    expect(iqamaRemaining(now, "fajr", 15))
      .toEqual({ due: false, remainingMs: expected.getTime() - now.getTime() });
    expect(iqamaRemaining(now, "fajr", 15).remainingMs).toBeGreaterThan(23 * 60 * 60 * 1000);
  });
  it("uses each mosque's unchanged offsets for all five prayers", () => {
    const mosque = MOSQUES.find((m) => m.id === "abubakr");
    if (!mosque) throw new Error("Mosque missing");
    const now = new Date(2026, 10, 28, 0, 0);
    const expected = { fajr: "04:49", dhuhr: "11:57", asr: "15:11", maghrib: "17:16", isha: "18:47" };
    for (const key of ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const) {
      expect(iqamaRemaining(now, key, mosque.offsets[key]))
        .toEqual({ due: false, remainingMs: atTime(now, expected[key]).getTime() - now.getTime() });
    }
  });
});

describe("adhan due state", () => {
  it("holds fajr adhan for exactly two minutes then advances to dhuhr", () => {
    expect(adhanStatus(new Date(2026, 10, 28, 4, 33, 59)).due).toBe(false);
    expect(adhanStatus(new Date(2026, 10, 28, 4, 34)).due).toBe(true);
    expect(adhanStatus(new Date(2026, 10, 28, 4, 35, 59, 999)).due).toBe(true);
    expect(adhanStatus(new Date(2026, 10, 28, 4, 36))).toMatchObject({ due: false, key: "dhuhr" });
  });
});
