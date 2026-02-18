import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Fix for default marker icon issue in React-Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

const MapView = ({ lots }) => {
    // Function to determine marker color based on availability
    const getMarkerColor = (lot) => {
        const availabilityPercent = (lot.availableSpots / lot.totalSpots) * 100;
        if (availabilityPercent > 50) return '#22c55e'; // Green
        if (availabilityPercent >= 10) return '#eab308'; // Yellow
        return '#ef4444'; // Red
    };

    // Create custom colored marker icons
    const createCustomIcon = (color) => {
        return new Icon({
            iconUrl: `data:image/svg+xml;base64,${btoa(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="32" height="48">
                    <path fill="${color}" stroke="#fff" stroke-width="2" d="M12 0C7.58 0 4 3.58 4 8c0 5.5 8 16 8 16s8-10.5 8-16c0-4.42-3.58-8-8-8z"/>
                    <circle cx="12" cy="8" r="3" fill="#fff"/>
                </svg>
            `)}`,
            iconSize: [32, 48],
            iconAnchor: [16, 48],
            popupAnchor: [0, -48],
        });
    };

    // Default center (India center)
    const defaultCenter = [20.5937, 78.9629];
    const defaultZoom = 5;

    return (
        <div className="w-full h-[600px] rounded-xl overflow-hidden shadow-lg border-2 border-gray-200">
            <MapContainer
                center={lots.length > 0 ? [lots[0].latitude, lots[0].longitude] : defaultCenter}
                zoom={lots.length > 0 ? 6 : defaultZoom}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {lots.map((lot) => (
                    <Marker
                        key={lot._id}
                        position={[lot.latitude, lot.longitude]}
                        icon={createCustomIcon(getMarkerColor(lot))}
                    >
                        <Popup>
                            <div className="p-2 min-w-[200px]">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">{lot.name}</h3>
                                <p className="text-gray-600 text-sm mb-1">{lot.location}</p>
                                <p className="text-orange-600 font-bold text-lg mb-2">₹{lot.pricePerHour}/hr</p>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-sm text-gray-500">Available:</span>
                                    <span className={`font-bold ${lot.availableSpots > 50 ? 'text-green-600' : lot.availableSpots > 10 ? 'text-yellow-600' : 'text-red-600'}`}>
                                        {lot.availableSpots}/{lot.totalSpots}
                                    </span>
                                </div>
                                <Link
                                    to={`/lots/${lot._id}`}
                                    className="block text-center bg-orange-600 text-white py-2 px-4 rounded-lg font-bold hover:bg-orange-700 transition"
                                >
                                    View Details
                                </Link>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default MapView;
