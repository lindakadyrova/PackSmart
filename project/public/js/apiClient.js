// public/js/apiClient.js
export const apiClient = {
    async getWeather(city, date) {
        const res = await fetch(`/api/weather?city=${city}&date=${date}`);
        if (!res.ok) throw new Error("Weather service not reachable.");
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        return data;
    },

    async getItems() {
        // Da die Datei in src/ liegt, muss dein Server (server.js) 
        // sie über die Route /api/items bereitstellen!
        const res = await fetch("/api/items"); 
        if (!res.ok) throw new Error("Packing items could not be loaded.");
        const data = await res.json();
        
        if (!data || !Array.isArray(data.basics)) {
            throw new Error("Invalid format in items data!");
        }
        return data;
    }
};