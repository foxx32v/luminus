#include <Arduino.h>
#include <WiFi.h>
#include <SocketIOclient.h>
#include <ArduinoJson.h>
#include <FastLED.h>
#include "secrets.h"
#define GRID 16
#define NUM_LEDS 256
#define DATA_PIN 5
#define LED_TYPE WS2812B
#define COLOR_ORDER GRB
CRGB leds[NUM_LEDS];
SocketIOclient socketIO;
static inline uint8_t hexNibble(char c) {
    if (c >= '0' && c <= '9') return c - '0';
    if (c >= 'a' && c <= 'f') return c - 'a' + 10;
    if (c >= 'A' && c <= 'F') return c - 'A' + 10;
    return 0;
}
static inline uint32_t parseColor(JsonVariant v) {
    if (v.is<const char*>()) {
        const char* s = v.as<const char*>();
        if (*s == '#') s++;
        else if (s[0] == '0' && (s[1] == 'x' || s[1] == 'X')) s += 2;
        uint32_t c = 0;
        while (*s) c = (c << 4) | hexNibble(*s++);
        return c;
    }
    return v.as<uint32_t>();
}
void drawMatrix(JsonArray matrix) {
    int n = min((int)matrix.size(), (int)NUM_LEDS);
    for (int i = 0; i < n; i++) {
        uint32_t color = parseColor(matrix[i]);
        int y = i / GRID;
        int x = i % GRID;
        int phys = y * GRID + ((y % 2 != 0) ? x : (GRID - 1 - x));
        leds[phys] = CRGB((color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff);
    }
    for (int i = n; i < NUM_LEDS; i++) leds[i] = CRGB::Black;
    for (int i = 0; i < NUM_LEDS; i++) {
        leds[i].r = dim8_raw(leds[i].r);
        leds[i].g = dim8_raw(leds[i].g);
        leds[i].b = dim8_raw(leds[i].b);
    }
    FastLED.show();
}
void socketIOEvent(socketIOmessageType_t type, uint8_t* payload, size_t length) {
    switch (type) {
        case sIOtype_DISCONNECT:
            break;
        case sIOtype_CONNECT:
            socketIO.send(sIOtype_CONNECT, "/");
            socketIO.send(sIOtype_EVENT, "[\"matrix:get\",{}]");
            break;
        case sIOtype_EVENT: {
            int idx = -1;
            for (size_t i = 0; i < length; i++) {
                if (payload[i] == '[') { idx = i; break; }
            }
            if (idx < 0) break;
            JsonDocument doc;
            DeserializationError err = deserializeJson(
                doc, payload + idx, length - idx,
                DeserializationOption::NestingLimit(3));
            if (err) break;
            JsonArray arr = doc.as<JsonArray>();
            if (arr.size() < 2) break;
            const char* event = arr[0].as<const char*>();
            if (event && strcmp(event, "matrix:update") == 0) {
                JsonObject data = arr[1];
                JsonArray matrix = data["matrix"];
                if (!matrix.isNull()) drawMatrix(matrix);
            }
            break;
        }
        default:
            break;
    }
}
void setup() {
    Serial.begin(115200);
    FastLED.addLeds<LED_TYPE, DATA_PIN, COLOR_ORDER>(leds, NUM_LEDS);
    FastLED.setBrightness(64);
    FastLED.setCorrection(TypicalLEDStrip);
    fill_solid(leds, NUM_LEDS, CRGB::Black);
    FastLED.show();
    WiFi.mode(WIFI_STA);
    WiFi.setSleep(false);
    WiFi.setTxPower(WIFI_POWER_19_5dBm);
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    while (WiFi.status() != WL_CONNECTED) delay(100);
#if USE_TLS
    socketIO.beginSSL(WS_HOST, WS_PORT, "/socket.io/?EIO=4");
    socketIO.setExtraHeaders("Origin: https://luminus.tail159406.ts.net");
#else
    socketIO.begin(WS_HOST, WS_PORT, "/socket.io/?EIO=4");
    socketIO.setExtraHeaders("Origin: http://10.191.44.99:8080");
#endif
    socketIO.onEvent(socketIOEvent);
    socketIO.setReconnectInterval(3000);
}
void loop() {
    if (WiFi.status() != WL_CONNECTED) {
        WiFi.reconnect();
        delay(500);
        return;
    }
    socketIO.loop();
}