# ALERTAMA — Flood Risk Mapping Application

🇺🇸 English | 🇧🇷 [Português](README.pt-BR.md)

A web application developed as an academic project for the Software Engineering course. The project provides an interactive map for visualizing flood and geological risk areas using official data from the Geological Survey of Brazil (SGB/CPRM).

The application was designed to provide a simple and accessible interface for exploring risk areas and understanding their geographic distribution.

> **Academic Project:** Developed for educational purposes and does not replace official alerts or emergency services.

---

## Overview

ALERTAMA combines a web interface with geographic data provided by SGB/CPRM. Users can interact with the map, explore mapped risk areas, and use their current location to identify their position on the map.

The project focuses on:

* Interactive geographic visualization
* Integration with external geographic services
* Location-based functionality
* Responsive web design
* Clear presentation of risk related information

---

## Features

### Interactive Risk Map

The main feature of the application is an interactive map powered by **Leaflet**.

The map displays geographic information related to flood risk areas provided by the SGB/CPRM.

Users can:

* Zoom in and out
* Navigate across the map
* Explore mapped areas
* View risk information geographically

### User Location

The application can request the user's geographic location through the browser. When permission is granted, the user's position is displayed on the map with a marker.

### Responsive Interface

The interface was designed to work across different screen sizes, including:

- Desktop
- Tablet
- Mobile devices

### External Data Integration

The application integrates geographic services provided by the **Geological Survey of Brazil (SGB/CPRM)** through **Esri Leaflet**.

This allows the application to display official geographic data without maintaining its own geographic database.

---

### Data Source

The risk information displayed by the application is provided by the Serviço Geológico do Brasil (SGB/CPRM). The application does not generate or modify the official risk classifications. It only provides a web interface for visualizing the available geographic information.

For official information and disaster prevention resources, visit:

[Serviço Geológico do Brasil — Prevention of Disasters](https://www.sgb.gov.br/prevencao-de-desastres)
