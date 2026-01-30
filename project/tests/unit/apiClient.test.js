import { jest } from "@jest/globals";
import { apiClient } from "../../public/js/apiClient.js";

global.fetch = jest.fn();

describe("apiClient.getWeather", () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  test("returns weather data when API call is successful", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        cityName: "Berlin",
        temp: 20,
      }),
    });

    const result = await apiClient.getWeather("Berlin", "2026-01-01");

    expect(fetch).toHaveBeenCalledWith(
      "/api/weather?city=Berlin&date=2026-01-01",
    );
    expect(result.cityName).toBe("Berlin");
  });

  test("throws error if city is not found", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      // json() hier nicht nötig, wiel getWeather Fehler vorher wirft
    });

    await expect(
      apiClient.getWeather("FakeCity", "2026-01-01"),
    ).rejects.toThrow("City not found!");
  });
});
