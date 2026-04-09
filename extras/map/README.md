# Map Module

Mapa interactivo de comerciantes en Mérida usando Leaflet.

## Estado

✅ **Disponible** - Módulo funcional

## Descripción

Módulo de mapa que permite:

- Visualizar comerciantes en un mapa interactivo
- Filtrar por categoría
- Buscar por ubicación
- Ver detalles de cada comerciante

## Configuración

```bash
# Instalar dependencias
npm install leaflet react-leaflet

# Configurar variables de entorno
NEXT_PUBLIC_MAP_CENTER_LAT=20.9674
NEXT_PUBLIC_MAP_CENTER_LNG=-89.5926
NEXT_PUBLIC_MAP_ZOOM=13
```

## Uso

```tsx
import { MeridaMap } from './MeridaMap';

export default function MapPage() {
  return (
    <MeridaMap
      merchants={merchants}
      center={[20.9674, -89.5926]}
      zoom={13}
      onMerchantClick={(merchant) => {
        console.log('Merchant clicked:', merchant);
      }}
    />
  );
}
```

## Componentes

### MeridaMap

Mapa principal de Mérida con comerciantes.

**Props:**
- `merchants` - Lista de comerciantes
- `center` - Centro del mapa [lat, lng]
- `zoom` - Nivel de zoom
- `onMerchantClick` - Callback al hacer clic en un comerciante

### MerchantMarker

Marcador de comerciante en el mapa.

**Props:**
- `merchant` - Datos del comerciante
- `onClick` - Callback al hacer clic

### MapFilter

Filtros para el mapa.

**Props:**
- `categories` - Lista de categorías
- `selectedCategory` - Categoría seleccionada
- `onCategoryChange` - Callback al cambiar categoría

## GeoJSON

El módulo incluye datos GeoJSON de Mérida:

- `merida-boundary.json` - Límites de Mérida
- `merida-neighborhoods.json` - Colonias de Mérida
- `merida-points-of-interest.json` - Puntos de interés

## Estilos

```css
.merida-map {
  width: 100%;
  height: 500px;
  border-radius: 12px;
  overflow: hidden;
}

.merchant-marker {
  background: #f97316;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
}
```

## Documentación

- [Leaflet Documentation](https://leafletjs.com/reference.html)
- [React Leaflet](https://react-leaflet.js.org/)
- [OpenStreetMap](https://www.openstreetmap.org/)
