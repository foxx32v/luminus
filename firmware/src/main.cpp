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

void drawMatrix(JsonArray matrix) {
    for (int i = 0; i < NUM_LEDS && i < (int)matrix.size(); i++) {
        uint32_t color;
        if (matrix[i].is<const char*>()) {
            String s = matrix[i].as<String>();
            if (s.startsWith("0x") || s.startsWith("0X")) s = s.substring(2);
            else if (s.startsWith("#")) s = s.substring(1);
            color = (uint32_t)strtoul(s.c_str(), nullptr, 16);
        } else {
            color = matrix[i].as<uint32_t>();
        }
        int y = i / GRID;
        int x = i % GRID;
        int phys = y * GRID + ((y % 2 != 0) ? x : (GRID - 1 - x));
        uint8_t r = (color >> 16) & 0xff;
        uint8_t g = (color >> 8)  & 0xff;
        uint8_t b =  color        & 0xff;
        leds[phys] = CRGB(r, g, b);
    }
    for (int i = matrix.size(); i < NUM_LEDS; i++) leds[i] = CRGB::Black;
    FastLED.show();
}

void socketIOEvent(socketIOmessageType_t type, uint8_t* payload, size_t length) {
    switch (type) {
        case sIOtype_DISCONNECT:
            break;
        case sIOtype_CONNECT:
            socketIO.send(sIOtype_CONNECT, "/");
            break;
        case sIOtype_EVENT: {
            String msg((char*)payload, length);
            int idx = msg.indexOf('[');
            if (idx == -1) break;
            JsonDocument doc;
            DeserializationError err = deserializeJson(doc, msg.substring(idx));
            if (err) break;
            JsonArray arr = doc.as<JsonArray>();
            if (arr.size() < 2) break;
            String event = arr[0].as<String>();
            if (event == "matrix:update") {
                JsonObject data = arr[1];
                if (data.isNull()) break;
                JsonArray matrix = data["matrix"];
                if (matrix.isNull()) break;
                drawMatrix(matrix);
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
    fill_solid(leds, NUM_LEDS, CRGB::Black);
    FastLED.show();
    WiFi.mode(WIFI_STA);
    WiFi.setSleep(false);
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    while (WiFi.status() != WL_CONNECTED) {
        delay(100);
    }
    #if USE_TLS
        socketIO.beginSSL(WS_HOST, WS_PORT, "/socket.io/?EIO=4");
        socketIO.setExtraHeaders("Origin: https://luminus.tail159406.ts.net");
    #else
        socketIO.begin(WS_HOST, WS_PORT, "/socket.io/?EIO=4");
    #endif
    socketIO.onEvent(socketIOEvent);
    socketIO.setReconnectInterval(1000);
}

void loop() {
    if (WiFi.status() != WL_CONNECTED) {
        WiFi.reconnect();
        delay(1000);
        return;
    }
    socketIO.loop();
}