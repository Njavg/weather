"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkweather"] = self["webpackChunkweather"] || []).push([["src_utils_WeatherDataProcessor_js"],{

/***/ "./src/utils/WeatherDataProcessor.js":
/*!*******************************************!*\
  !*** ./src/utils/WeatherDataProcessor.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ WeatherDataProcessor)\n/* harmony export */ });\nclass WeatherDataProcessor {\n  static extractData(rawData) {\n    return {\n      location: rawData.resolvedAddress,\n      temp: rawData.currentConditions.temp,\n      conditions: rawData.currentConditions.conditions,\n      icon: rawData.currentConditions.icon,\n      humidity: rawData.currentConditions.humidity,\n      feelslike: rawData.currentConditions.feelslike,\n    };\n  }\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdXRpbHMvV2VhdGhlckRhdGFQcm9jZXNzb3IuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3dlYXRoZXIvLi9zcmMvdXRpbHMvV2VhdGhlckRhdGFQcm9jZXNzb3IuanM/ZmE3MCJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgZGVmYXVsdCBjbGFzcyBXZWF0aGVyRGF0YVByb2Nlc3NvciB7XG4gIHN0YXRpYyBleHRyYWN0RGF0YShyYXdEYXRhKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGxvY2F0aW9uOiByYXdEYXRhLnJlc29sdmVkQWRkcmVzcyxcbiAgICAgIHRlbXA6IHJhd0RhdGEuY3VycmVudENvbmRpdGlvbnMudGVtcCxcbiAgICAgIGNvbmRpdGlvbnM6IHJhd0RhdGEuY3VycmVudENvbmRpdGlvbnMuY29uZGl0aW9ucyxcbiAgICAgIGljb246IHJhd0RhdGEuY3VycmVudENvbmRpdGlvbnMuaWNvbixcbiAgICAgIGh1bWlkaXR5OiByYXdEYXRhLmN1cnJlbnRDb25kaXRpb25zLmh1bWlkaXR5LFxuICAgICAgZmVlbHNsaWtlOiByYXdEYXRhLmN1cnJlbnRDb25kaXRpb25zLmZlZWxzbGlrZSxcbiAgICB9O1xuICB9XG59Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/utils/WeatherDataProcessor.js\n\n}");

/***/ })

}]);