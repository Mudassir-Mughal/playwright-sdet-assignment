import { test, expect } from '@playwright/test';
import { WeatherApi } from '../../api/WeatherApi.js';

import dotenv from 'dotenv';
dotenv.config();

const API_KEY = process.env.API_KEY;

test('Validate Weather API using POM', async ({ request }) => {

    const weatherApi = new WeatherApi(request);

    const response = await weatherApi.getWeather('Islamabad', API_KEY);

    // Validate status
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validate city
    expect(body.name).toBe('Islamabad');

    // Validate temperature
    expect(body.main.temp).toBeDefined();

    console.log('Response Status:', response.status());
    console.log('Temperature:', body.main.temp);
    console.log('City:', body.name);
});

