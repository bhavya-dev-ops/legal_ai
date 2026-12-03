import React, { useState, useEffect, useRef } from "react";
import {
  HiOutlineLocationMarker,
  HiOutlineSearch,
  HiOutlinePhone,
  HiOutlineExternalLink,
  HiStar,
  HiOutlineMap,
  HiOutlineExclamationCircle,
  HiOutlineSparkles,
  HiOutlineGlobeAlt,
  HiOutlineClock
} from "react-icons/hi";
import toast from "react-hot-toast";
import axios from "axios";
import L from "leaflet";

interface LegalAidCenter {
  id: string;
  name: string;
  category: string[];
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  rating?: number | null;
  openNow?: boolean | null;
  description?: string;
}

const CATEGORIES = [
  "All Types",
  "Tenancy",
  "Employment",
  "Land",
  "Family",
  "Criminal",
  "Consumer",
  "Self-Defence"
];

const LegalAidLocator: React.FC = () => {
  const [issueType, setIssueType] = useState<string>("All Types");
  const [locationInput, setLocationInput] = useState<string>("");
  const [searchedLocation, setSearchedLocation] = useState<string>("");
  const [centers, setCenters] = useState<LegalAidCenter[]>([]);
  const [selectedCenterId, setSelectedCenterId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [geoLoading, setGeoLoading] = useState<boolean>(false);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapInstance = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Ensure Leaflet default icons exist
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
      iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    });
  }, []);

  // Initialize Map
  useEffect(() => {
    if (!mapRef.current) return;

    if (!leafletMapInstance.current) {
      const map = L.map(mapRef.current).setView([20.5937, 78.9629], 5); // India center default

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        subdomains: ["a", "b", "c"],
        maxZoom: 19,
      }).addTo(map);

      leafletMapInstance.current = map;
    }

    return () => {
      if (leafletMapInstance.current) {
        leafletMapInstance.current.remove();
        leafletMapInstance.current = null;
      }
    };
  }, []);

  // Update Markers & Fit Map Bounds when `centers` change
  useEffect(() => {
    const map = leafletMapInstance.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach((marker) => marker.remove());
    markersRef.current = {};

    if (centers.length === 0) return;

    const bounds: L.LatLngTuple[] = [];

    const customIcon = L.divIcon({
      className: "custom-leaflet-pin",
      html: `<div style="background-color: #f59e0b; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4); color: black;">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd" />
              </svg>
            </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32],
    });

    centers.forEach((center) => {
      if (center.latitude && center.longitude) {
        const marker = L.marker([center.latitude, center.longitude], { icon: customIcon }).addTo(map);

        marker.bindPopup(`
          <div style="font-family: sans-serif; padding: 2px;">
            <strong style="color: #0f172a; font-size: 14px; display: block; margin-bottom: 4px;">${center.name}</strong>
            <span style="color: #475569; font-size: 12px; display: block;">${center.address}</span>
            ${center.phone !== "Phone unavailable" ? `<a href="tel:${center.phone}" style="color: #d97706; font-size: 12px; font-weight: bold; text-decoration: none; margin-top: 6px; display: inline-block;">📞 ${center.phone}</a>` : ''}
          </div>
        `);

        marker.on("click", () => {
          setSelectedCenterId(center.id);
          const card = cardRefs.current[center.id];
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        });

        markersRef.current[center.id] = marker;
        bounds.push([center.latitude, center.longitude]);
      }
    });

    if (bounds.length > 0) {
      if (bounds.length === 1) {
        map.setView(bounds[0], 14);
      } else {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [centers]);

  // Main Live Search Function
  const handleSearch = async (locToSearch?: string, catToSearch?: string) => {
    const targetLoc = locToSearch !== undefined ? locToSearch : locationInput;
    const targetCat = catToSearch !== undefined ? catToSearch : issueType;

    if (!targetLoc || !targetLoc.trim()) {
      toast.error("Please enter a city, area, or pincode to search.");
      return;
    }

    setLoading(true);
    setErrorMessage(null);
    setHasSearched(true);
    setSearchedLocation(targetLoc);

    try {
      const response = await axios.get("http://localhost:5001/api/legal-aid-search", {
        params: {
          location: targetLoc,
          category: targetCat,
        },
      });

      if (Array.isArray(response.data)) {
        setCenters(response.data);
      } else {
        setCenters([]);
      }
    } catch (err: any) {
      console.error("Legal Aid Search API error:", err);
      const apiErr = err.response?.data?.error || "Couldn't load results right now. Please try again shortly.";
      setErrorMessage(apiErr);
      setCenters([]);
    } finally {
      setLoading(false);
    }
  };

  // Browser Geolocation
  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`;
        setLocationInput(coords);
        setGeoLoading(false);
        toast.success("Current location captured!");
        handleSearch(coords, issueType);
      },
      (error) => {
        setGeoLoading(false);
        console.warn("Geolocation error:", error);
        toast.error("Unable to retrieve location. Please type your city/area manually.");
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleCardClick = (center: LegalAidCenter) => {
    setSelectedCenterId(center.id);

    const map = leafletMapInstance.current;
    if (map && center.latitude && center.longitude) {
      map.flyTo([center.latitude, center.longitude], 15, { duration: 1.2 });
      const marker = markersRef.current[center.id];
      if (marker) {
        marker.openPopup();
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* Dynamic Leaflet marker styling override */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />

      {/* Header Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-amber-950/40 via-[#17171c] to-indigo-950/40 border border-amber-500/20 p-6 md:p-8 shadow-2xl overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <HiOutlineSparkles className="w-4 h-4" /> 100% Free Live Search (OpenStreetMap)
          </div>
          <h1 className="text-3xl md:text-4xl font-serif-legal font-bold text-white tracking-tight leading-tight">
            Find Legal Help Near You
          </h1>
          <p className="text-slate-300 text-sm md:text-base mt-2">
            Search live legal aid centers, NGOs, DLSA offices, and advocates across any city or region in India.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#17171c] border border-white/10 rounded-2xl p-4 md:p-6 shadow-xl space-y-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          {/* Issue Type Dropdown */}
          <div className="md:col-span-4 space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Issue Type
            </label>
            <select
              value={issueType}
              onChange={(e) => {
                setIssueType(e.target.value);
                if (hasSearched && locationInput) {
                  handleSearch(locationInput, e.target.value);
                }
              }}
              className="w-full bg-[#0f0f12] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#17171c] text-white">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Location Input & Geolocation */}
          <div className="md:col-span-5 space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Region / City / Pincode
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Enter city, area (e.g. Connaught Place, Mumbai, Bengaluru)..."
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
                className="w-full bg-[#0f0f12] border border-white/15 rounded-xl pl-4 pr-12 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button
                type="button"
                onClick={handleUseMyLocation}
                title="Use My Current Location"
                disabled={geoLoading}
                className="absolute right-2 p-2 rounded-lg bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition-colors"
              >
                {geoLoading ? (
                  <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <HiOutlineLocationMarker className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Search Button */}
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-gold text-black font-semibold rounded-xl py-3 px-6 flex items-center justify-center gap-2 hover:opacity-95 transition-all shadow-gold disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Searching...</span>
                </>
              ) : (
                <>
                  <HiOutlineSearch className="w-5 h-5" />
                  <span>Search Advocates</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Main Content: List & Map Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Results Cards (7 Cols on desktop) */}
        <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
          {/* Status Banners */}
          {loading && (
            <div className="bg-[#17171c] border border-amber-500/30 rounded-2xl p-8 text-center space-y-3 shadow-lg">
              <div className="w-10 h-10 border-3 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-white font-medium text-sm">
                Fetching live legal aid centers & advocates from OpenStreetMap Legal Aid Network...
              </p>
              <p className="text-slate-400 text-xs">
                Searching for advocates near <span className="text-amber-400">{searchedLocation}</span>
              </p>
            </div>
          )}

          {errorMessage && !loading && (
            <div className="bg-rose-950/30 border border-rose-900/50 rounded-2xl p-6 text-center space-y-2 text-rose-300">
              <HiOutlineExclamationCircle className="w-8 h-8 text-rose-400 mx-auto" />
              <p className="font-semibold text-sm">Couldn't load results right now. Please try again shortly.</p>
              <p className="text-xs text-rose-400/80">
                {errorMessage}
              </p>
            </div>
          )}

          {!hasSearched && !loading && (
            <div className="bg-[#17171c] border border-white/10 rounded-2xl p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
                <HiOutlineGlobeAlt className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">Search Any Location</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Enter a city, town, or pincode above, or click the location icon to find nearby legal aid centers and legal counsel.
              </p>
            </div>
          )}

          {hasSearched && !loading && !errorMessage && centers.length === 0 && (
            <div className="bg-[#17171c] border border-white/10 rounded-2xl p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
                <HiOutlineSearch className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white">No Results Found</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                No legal aid centers or advocates found near "<span className="text-amber-400">{searchedLocation}</span>". Try a nearby city or broaden your search.
              </p>
            </div>
          )}

          {/* Cards List */}
          {!loading &&
            !errorMessage &&
            centers.map((center) => {
              const isSelected = selectedCenterId === center.id;
              return (
                <div
                  key={center.id}
                  ref={(el) => (cardRefs.current[center.id] = el)}
                  onClick={() => handleCardClick(center)}
                  className={`bg-[#17171c] border rounded-2xl p-5 md:p-6 transition-all cursor-pointer space-y-4 ${
                    isSelected
                      ? "border-amber-500 shadow-gold bg-[#1e1e24]"
                      : "border-white/10 hover:border-amber-500/40 hover:bg-[#1a1a20]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif-legal text-lg font-bold text-white leading-snug">
                        {center.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        {/* Rating Badge */}
                        {center.rating ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
                            <HiStar className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            {center.rating.toFixed(1)}
                          </span>
                        ) : null}

                        {/* Open Now Badge */}
                        {center.openNow !== undefined && center.openNow !== null && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                              center.openNow
                                ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                                : "bg-zinc-800 border border-zinc-700 text-zinc-400"
                            }`}
                          >
                            <HiOutlineClock className="w-3 h-3" />
                            {center.openNow ? "Open Now" : "Closed"}
                          </span>
                        )}

                        {/* Category Tags */}
                        {center.category.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Address & Phone Details */}
                  <div className="space-y-2 text-xs md:text-sm text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <HiOutlineLocationMarker className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{center.address}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <HiOutlinePhone className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className={center.phone === "Phone unavailable" ? "text-slate-500 italic" : "text-amber-300 font-medium"}>
                        {center.phone}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                    {center.phone !== "Phone unavailable" ? (
                      <a
                        href={`tel:${center.phone.replace(/[^0-9+]/g, "")}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 text-amber-300 font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                      >
                        <HiOutlinePhone className="w-4 h-4" />
                        Call Now
                      </a>
                    ) : (
                      <button
                        disabled
                        className="flex-1 bg-white/5 border border-white/5 text-slate-600 font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed"
                      >
                        <HiOutlinePhone className="w-4 h-4" />
                        No Phone
                      </button>
                    )}

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        center.name + " " + center.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                    >
                      <HiOutlineExternalLink className="w-4 h-4 text-slate-400" />
                      Get Directions
                    </a>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Interactive Leaflet Map (5 Cols on desktop, sticky) */}
        <div className="lg:col-span-5 order-1 lg:order-2">
          <div className="sticky top-[90px] bg-[#17171c] border border-white/10 rounded-2xl p-2 shadow-xl">
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/5 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <HiOutlineMap className="w-4 h-4 text-amber-400" /> Live Interactive Map
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {centers.length} {centers.length === 1 ? "Result" : "Results"}
              </span>
            </div>
            <div
              ref={mapRef}
              className="w-full h-[400px] md:h-[550px] rounded-xl overflow-hidden z-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalAidLocator;
