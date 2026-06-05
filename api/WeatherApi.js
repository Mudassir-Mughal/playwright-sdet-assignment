export class WeatherApi {

    constructor(request) {
        this.request = request;
        this.baseURL = process.env.BASE_URL_WEATHER;
    }

    async getWeather(city, apiKey) {
        return await this.request.get(
            `${this.baseURL}?q=${city}&appid=${apiKey}&units=metric`
        );
    }
}