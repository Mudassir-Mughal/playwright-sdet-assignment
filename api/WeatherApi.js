export class WeatherApi {

    constructor(request) {
        this.request = request;
        this.baseURL = 'https://api.openweathermap.org/data/2.5/weather';
    }

    async getWeather(city, apiKey) {
        return await this.request.get(
            `${this.baseURL}?q=${city}&appid=${apiKey}&units=metric`
        );
    }
}